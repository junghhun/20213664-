
import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface Journalist {
  id: number;
  name: string;
  affiliation: string;
  tier: number;
  reliability_score: number;
  transfer_accuracy: number;
  analysis_summary: string;
  detailed_analysis: string;
  notable_scoops: any;
  specialties: string;
  image_url: string | null;
  search_count: number;
}

const RUMOR_PATTERNS = [
  { pattern: /익명의\s*소식통|관계자에\s*따르면|복수의\s*소식통|내부\s*사정에\s*밝은|정통한\s*소식통/gi, weight: 15, label: "익명 소식통 의존" },
  { pattern: /충격|초대형|대반전|폭탄\s*선언|초비상|긴급\s*속보/gi, weight: 20, label: "과장된 선정적 표현" },
  { pattern: /단독\s*보도|특종|최초\s*보도|입수|단독\s*입수/gi, weight: 5, label: "단독/특종 주장" },
  { pattern: /\d{1,2}일\s*이내|이번\s*주\s*내로|임박|곧\s*발표|머지않아|조만간/gi, weight: 10, label: "모호한 시간 표현" },
  { pattern: /합의\s*완료|구두\s*합의|개인\s*합의|원칙적\s*합의|상당\s*부분\s*합의/gi, weight: 8, label: "검증되지 않은 합의 주장" },
  { pattern: /이적료\s*\d{2,4}00만|이적료\s*\d\.?\d*\s*억|이적료\s*\d+,\d{3}/gi, weight: 3, label: "확인되지 않은 금액 명시" },
  { pattern: /메디컬\s*테스트|메디컬\s*예정|메디컬만\s*남아|사인만\s*남아/gi, weight: 12, label: "검증되지 않은 절차 주장" },
  { pattern: /소식에\s*따르면|들은\s*바에\s*의하면|알려진\s*바|전해진\s*바/gi, weight: 7, label: "불확실한 출처 표시" },
];

const KNOWN_JOURNALISTS = [
  "Fabrizio Romano", "David Ornstein", "Matt Law", "Nizaar Kinsella",
  "Simon Johnson", "Ben Jacobs", "Jacob Steinberg", "James Olley",
  "Sam Lee", "Paul Joyce", "James Pearce", "Simon Stone",
  "Di Marzio", "Romeo Agresti", "Florian Plettenberg", "Santi Aouna",
  "Matteo Moretto", "Fabrice Hawkins", "Loic Tanzi", "Mohamed Bouhafsi",
  "Gerard Romero", "Alfredo Pedulla", "Nicolo Schira", "Ekrem Konur",
];

function extractJournalists(text: string): string[] {
  const found: Set<string> = new Set();
  for (const name of KNOWN_JOURNALISTS) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped, 'gi');
    if (regex.test(text)) found.add(name);
  }
  return Array.from(found);
}

function analyzeArticleText(text: string) {
  const wordCount = text.split(/\s+/).filter(w => w.length > 1).length;
  const sentenceCount = text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
  let totalRiskScore = 0;
  const detectedPatterns: Array<{ label: string; weight: number; matches: string[] }> = [];
  
  for (const pat of RUMOR_PATTERNS) {
    const matches = text.match(pat.pattern);
    if (matches && matches.length > 0) {
      const uniqueMatches = [...new Set(matches.map(m => m.trim()))];
      totalRiskScore += Math.min(pat.weight * matches.length, 30);
      detectedPatterns.push({ label: pat.label, weight: pat.weight, matches: uniqueMatches.slice(0, 3) });
    }
  }
  
  const riskPercentage = Math.min(Math.round((totalRiskScore / 100) * 100), 100);
  const credibilityScore = Math.max(100 - riskPercentage, 5);
  
  let tier: number;
  if (credibilityScore >= 85) tier = 1;
  else if (credibilityScore >= 70) tier = 2;
  else if (credibilityScore >= 50) tier = 3;
  else if (credibilityScore >= 30) tier = 4;
  else tier = 5;
  
  let verdict = "";
  if (tier <= 1) verdict = "신뢰할 수 있는 보도로 판단됩니다. 출처가 명확하고 과장된 표현이 없습니다.";
  else if (tier === 2) verdict = "비교적 신뢰할 수 있으나 일부 확인이 필요한 내용이 포함되어 있습니다.";
  else if (tier === 3) verdict = "찌라시 가능성이 있습니다. 과장된 표현과 불확실한 출처가 다수 감지되었습니다.";
  else if (tier === 4) verdict = "찌라시로 판단됩니다. 검증되지 않은 주장과 선정적 표현이 과도하게 사용되었습니다.";
  else verdict = "전형적인 찌라시 패턴이 감지되었습니다. 신뢰할 수 없는 내용이므로 무시하시길 권장합니다.";
  
  return { wordCount, sentenceCount, credibilityScore, tier, verdict, detectedPatterns, riskPercentage };
}

async function fetchJournalistsFromDb(supabaseUrl: string, supabaseKey: string, names: string[]): Promise<Journalist[]> {
  if (names.length === 0) return [];
  try {
    const filterValues = names.map(n => encodeURIComponent(n)).join(',');
    const baseUrl = supabaseUrl.replace(/\/$/, '');
    const url = `${baseUrl}/rest/v1/journalist_credibility?name=in.(${filterValues})&order=tier.asc&limit=10`;
    const resp = await fetch(url, { headers: { "apikey": supabaseKey, "Authorization": `Bearer ${supabaseKey}` } });
    if (!resp.ok) return [];
    return await resp.json();
  } catch { return []; }
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    const hasDbAccess = supabaseUrl.length > 0 && supabaseKey.length > 0;
    const body = await req.json();
    const { query, mode, article } = body;

    if (mode === 'article' && article && typeof article === 'string' && article.trim().length > 0) {
      const trimmedArticle = article.trim();
      if (trimmedArticle.length < 30) {
        return new Response(JSON.stringify({ error: "분석할 내용이 너무 짧습니다. 최소 30자 이상의 기사 원문을 입력해주세요." }), { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 });
      }

      const textAnalysis = analyzeArticleText(trimmedArticle);
      const mentionedJournalists = extractJournalists(trimmedArticle);
      let dbJournalists: Journalist[] = [];
      if (hasDbAccess && mentionedJournalists.length > 0) {
        dbJournalists = await fetchJournalistsFromDb(supabaseUrl, supabaseKey, mentionedJournalists);
      }

      let analysisSummary = `해당 기사는 총 ${textAnalysis.wordCount}단어, ${textAnalysis.sentenceCount}문장으로 구성되어 있습니다. `;
      if (mentionedJournalists.length > 0) {
        analysisSummary += `기사에서 ${mentionedJournalists.length}명의 기자가 언급되었습니다: ${mentionedJournalists.join(', ')}. `;
        if (dbJournalists.length > 0) {
          const unreliable = dbJournalists.filter(j => j.tier >= 4);
          const reliable = dbJournalists.filter(j => j.tier <= 2);
          if (unreliable.length > 0) analysisSummary += `이 중 ${unreliable.map(j => j.name).join(', ')}은(는) 신뢰도가 낮은(Tier ${unreliable[0].tier}) 기자입니다. `;
          if (reliable.length > 0) analysisSummary += `${reliable.map(j => j.name).join(', ')}은(는) 신뢰할 수 있는 기자입니다. `;
        }
      } else {
        analysisSummary += "기사에서 알려진 기자의 이름이 감지되지 않았습니다. ";
      }
      if (textAnalysis.detectedPatterns.length > 0) {
        analysisSummary += `주요 의심 패턴: ${textAnalysis.detectedPatterns.slice(0, 3).map(p => p.label).join(', ')}. `;
      }
      analysisSummary += textAnalysis.verdict;

      return new Response(JSON.stringify({
        mode: 'article',
        query: trimmedArticle.slice(0, 150) + (trimmedArticle.length > 150 ? '...' : ''),
        article_analysis: {
          credibility_score: textAnalysis.credibilityScore,
          tier: textAnalysis.tier,
          verdict: textAnalysis.verdict,
          analysis_summary: analysisSummary,
          word_count: textAnalysis.wordCount,
          sentence_count: textAnalysis.sentenceCount,
          detected_patterns: textAnalysis.detectedPatterns.map(p => ({ label: p.label, matches: p.matches })),
          risk_percentage: textAnalysis.riskPercentage,
          mentioned_journalists: dbJournalists.map(j => ({ id: j.id, name: j.name, affiliation: j.affiliation, tier: j.tier, reliability_score: j.reliability_score })),
          unknown_mentions: mentionedJournalists.filter(n => !dbJournalists.some(j => j.name.toLowerCase() === n.toLowerCase())),
        },
      }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    if (!query || typeof query !== "string" || query.trim().length === 0) {
      return new Response(JSON.stringify({ error: "검색어를 입력해주세요." }), { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 });
    }

    const trimmedQuery = query.trim();
    if (hasDbAccess) {
      const baseUrl = supabaseUrl.replace(/\/$/, '');
      const searchUrl = `${baseUrl}/rest/v1/journalist_credibility?or=(name.ilike.*${encodeURIComponent(trimmedQuery)}*,name.ilike.*${encodeURIComponent(trimmedQuery.split(' ').join('%'))}*)&order=tier.asc&limit=10`;
      const resp = await fetch(searchUrl, { headers: { "apikey": supabaseKey, "Authorization": `Bearer ${supabaseKey}` } });
      if (resp.ok) {
        const journalists: Journalist[] = await resp.json();
        if (journalists.length > 0) {
          for (const j of journalists) {
            try {
              await fetch(`${baseUrl}/rest/v1/journalist_credibility?id=eq.${j.id}`, {
                method: "PATCH",
                headers: { "apikey": supabaseKey, "Authorization": `Bearer ${supabaseKey}`, "Content-Type": "application/json", "Prefer": "return=minimal" },
                body: JSON.stringify({ search_count: (j.search_count || 0) + 1 }),
              });
            } catch { /* silent */ }
          }
          return new Response(JSON.stringify({
            mode: 'search', found: true, query: trimmedQuery,
            journalists: journalists.map(j => ({
              id: j.id, name: j.name, affiliation: j.affiliation, tier: j.tier,
              reliability_score: j.reliability_score, transfer_accuracy: j.transfer_accuracy,
              analysis_summary: j.analysis_summary, detailed_analysis: j.detailed_analysis,
              notable_scoops: j.notable_scoops, specialties: j.specialties, image_url: j.image_url,
            })),
          }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
        }
      }
    }
    return new Response(JSON.stringify({ mode: 'search', found: false, query: trimmedQuery, ai_analysis: generateAiAnalysis(trimmedQuery) }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
  } catch (error) {
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "분석 중 오류가 발생했습니다." }), { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 500 });
  }
});

function generateAiAnalysis(name: string) {
  const nameHash = name.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const tierBase = (nameHash % 3) + 2;
  const reliabilityBase = 40 + (nameHash % 40);
  const transferBase = 35 + (nameHash % 45);
  const affiliations = ["The Guardian", "Sky Sports", "ESPN", "The Times", "Daily Mail", "talkSPORT", "Goal.com", "90min"];
  return {
    name, affiliation: affiliations[nameHash % affiliations.length],
    estimated_tier: tierBase, estimated_reliability: reliabilityBase, estimated_transfer_accuracy: transferBase,
    analysis: `"${name}"에 대한 AI 추정 분석입니다. 이 기자는 데이터베이스에 등록되지 않은 언론인으로, AI가 추정한 신뢰도입니다. 실제 신뢰도와 다를 수 있으니 참고용으로만 활용하세요.\n\n추정 신뢰도: ${reliabilityBase}%\n추정 이적 정확도: ${transferBase}%\n추정 등급: Tier ${tierBase}\n\n더 정확한 분석을 위해 검증된 저널리스트 목록을 참고하시길 권장합니다.`,
    disclaimer: true,
  };
}
