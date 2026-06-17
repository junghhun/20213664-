import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const FOOTBALL_DATA_API = "https://api.football-data.org/v4";
const CHELSEA_TEAM_ID = 61;
const CACHE_TTL_HOURS = 6;

interface FootballMatch {
  id: number;
  utcDate: string;
  status: string;
  matchday: number;
  stage: string;
  lastUpdated: string;
  homeTeam: { id: number; name: string; shortName: string; tla: string; crest: string };
  awayTeam: { id: number; name: string; shortName: string; tla: string; crest: string };
  score: { winner: string | null; duration: string; fullTime: { home: number | null; away: number | null }; halfTime: { home: number | null; away: number | null } };
  competition: { id: number; name: string; code: string };
  season: { id: number; startDate: string; endDate: string };
  area: { id: number; name: string };
  referees: { id: number; name: string; type: string; nationality: string }[];
  venue?: string;
}

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

function formatKST(utcDate: string): { date: string; time: string } {
  const d = new Date(utcDate);
  const kst = new Date(d.getTime() + 9 * 60 * 60 * 1000);
  const days = ["일", "월", "화", "수", "목", "금", "토"];
  const y = kst.getFullYear();
  const m = String(kst.getMonth() + 1).padStart(2, "0");
  const day = String(kst.getDate()).padStart(2, "0");
  const dow = days[kst.getDay()];
  const hh = String(kst.getHours()).padStart(2, "0");
  const mm = String(kst.getMinutes()).padStart(2, "0");
  return {
    date: `${y}.${m}.${day} (${dow})`,
    time: `${hh}:${mm} KST`,
  };
}

function generateLocation(homeTeamName: string, isChelseaHome: boolean): string {
  if (isChelseaHome) return "스탬포드 브릿지 (홈)";
  const shortNames: Record<string, string> = {
    "Arsenal FC": "에미레이츠 (원정)",
    "Tottenham Hotspur FC": "토트넘 홋스퍼 스타디움 (원정)",
    "Manchester City FC": "에티하드 (원정)",
    "Manchester United FC": "올드 트래포드 (원정)",
    "Liverpool FC": "앤필드 (원정)",
    "Newcastle United FC": "세인트 제임스 파크 (원정)",
    "Aston Villa FC": "빌라 파크 (원정)",
    "Brighton & Hove Albion FC": "아멕스 스타디움 (원정)",
    "West Ham United FC": "런던 스타디움 (원정)",
    "Crystal Palace FC": "셀허스트 파크 (원정)",
    "Everton FC": "구디슨 파크 (원정)",
    "Fulham FC": "크레이븐 코티지 (원정)",
    "Wolverhampton Wanderers FC": "몰리뉴 (원정)",
    "Nottingham Forest FC": "시티 그라운드 (원정)",
    "Brentford FC": "Gtech 커뮤니티 스타디움 (원정)",
    "AFC Bournemouth": "바이탈리티 스타디움 (원정)",
    "Southampton FC": "세인트 메리즈 (원정)",
    "Leicester City FC": "킹 파워 스타디움 (원정)",
    "Leeds United FC": "엘런드 로드 (원정)",
    "Ipswich Town FC": "포트먼 로드 (원정)",
  };
  return shortNames[homeTeamName] || `${homeTeamName} (원정)`;
}

function getVenue(homeTeamName: string, _awayTeamName: string, _match: FootballMatch): string {
  const venues: Record<string, string> = {
    "Chelsea FC": "Stamford Bridge, London",
    "Arsenal FC": "Emirates Stadium, London",
    "Tottenham Hotspur FC": "Tottenham Hotspur Stadium, London",
    "West Ham United FC": "London Stadium, London",
    "Crystal Palace FC": "Selhurst Park, London",
    "Fulham FC": "Craven Cottage, London",
    "Brentford FC": "Gtech Community Stadium, London",
    "Manchester City FC": "Etihad Stadium, Manchester",
    "Manchester United FC": "Old Trafford, Manchester",
    "Liverpool FC": "Anfield, Liverpool",
    "Everton FC": "Goodison Park, Liverpool",
    "Newcastle United FC": "St James' Park, Newcastle",
    "Aston Villa FC": "Villa Park, Birmingham",
    "Wolverhampton Wanderers FC": "Molineux Stadium, Wolverhampton",
    "Brighton & Hove Albion FC": "Amex Stadium, Brighton",
    "Nottingham Forest FC": "The City Ground, Nottingham",
    "AFC Bournemouth": "Vitality Stadium, Bournemouth",
    "Southampton FC": "St Mary's Stadium, Southampton",
    "Leicester City FC": "King Power Stadium, Leicester",
    "Leeds United FC": "Elland Road, Leeds",
    "Ipswich Town FC": "Portman Road, Ipswich",
  };
  return venues[homeTeamName] || `${homeTeamName} Stadium`;
}

async function fetchFromAPI(apiKey: string, dateFrom: string, dateTo: string): Promise<FootballMatch[]> {
  const url = `${FOOTBALL_DATA_API}/teams/${CHELSEA_TEAM_ID}/matches?dateFrom=${dateFrom}&dateTo=${dateTo}&limit=100`;

  console.log("Fetching from football-data.org:", url);

  const response = await fetch(url, {
    headers: { "X-Auth-Token": apiKey },
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("football-data.org API Error:", response.status, errorText);

    if (response.status === 429) {
      throw new Error("football-data.org API rate limit exceeded (429). 잠시 후 다시 시도해주세요.");
    }
    if (response.status === 403) {
      throw new Error("football-data.org API key is invalid or expired (403). 새로운 API 키를 발급받아야 합니다.");
    }
    if (response.status === 400) {
      throw new Error(`football-data.org bad request (400): ${errorText}. 날짜 범위나 요청 형식을 확인해주세요.`);
    }

    throw new Error(`football-data.org API error ${response.status}: ${errorText}`);
  }

  const data = await response.json();

  if (!data.matches || !Array.isArray(data.matches)) {
    console.error("Unexpected API response format:", JSON.stringify(data).substring(0, 300));
    throw new Error("football-data.org returned unexpected data format");
  }

  console.log(`Got ${data.matches.length} matches from API`);
  return data.matches;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!supabaseUrl || !supabaseServiceKey) {
      console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY env vars");
      return new Response(
        JSON.stringify({
          error: "Server configuration error",
          message: "Supabase 환경 변수가 설정되지 않았습니다.",
        }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Read API key from DB
    const { data: apiKeyRow, error: keyError } = await supabase
      .from("app_settings")
      .select("value")
      .eq("key", "FOOTBALL_DATA_API_KEY")
      .maybeSingle();

    if (keyError) {
      console.error("DB error fetching API key:", keyError);
      return new Response(
        JSON.stringify({
          error: "Database error",
          message: `API 키를 불러오는 중 DB 오류: ${keyError.message}`,
        }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!apiKeyRow?.value) {
      console.error("API key not found in app_settings");
      return new Response(
        JSON.stringify({
          error: "API key not configured",
          message: "football-data.org API 키가 DB에 설정되지 않았습니다. app_settings 테이블에 FOOTBALL_DATA_API_KEY를 추가해주세요.",
          guide: "https://www.football-data.org/client/register 에서 무료 API 키를 발급받으세요.",
        }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const apiKey = apiKeyRow.value;
    console.log("API key loaded from DB, length:", apiKey.length);

    const url = new URL(req.url);
    const forceRefresh = url.searchParams.get("refresh") === "true";
    const seasonParam = url.searchParams.get("season");

    const now = new Date();
    const dateFrom = seasonParam
      ? `${seasonParam}-01-01`
      : new Date(now.getFullYear() - 1, 0, 1).toISOString().split("T")[0];
    const dateTo = seasonParam
      ? `${parseInt(seasonParam) + 1}-06-30`
      : new Date(now.getFullYear() + 1, 5, 30).toISOString().split("T")[0];

    console.log(`Date range: ${dateFrom} ~ ${dateTo}`);

    // Check cache first
    if (!forceRefresh) {
      const { data: cached, error: cacheCheckError } = await supabase
        .from("fixtures_cache")
        .select("updated_at")
        .order("updated_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (cacheCheckError) {
        console.error("Cache check error:", cacheCheckError);
      }

      if (cached) {
        const cacheAge = Date.now() - new Date(cached.updated_at).getTime();
        const cacheHours = cacheAge / (1000 * 60 * 60);

        if (cacheHours < CACHE_TTL_HOURS) {
          console.log("Returning cached data, age:", cacheHours.toFixed(1), "hours");
          const { data: fixtures, error: fixturesError } = await supabase
            .from("fixtures_cache")
            .select("*")
            .order("utc_date", { ascending: true });

          if (fixturesError) {
            console.error("Error fetching cached fixtures:", fixturesError);
          }

          return new Response(
            JSON.stringify({ fixtures: fixtures || [], source: "cache" }),
            { headers: { ...corsHeaders, "Content-Type": "application/json" } }
          );
        }
      }
    }

    console.log("Fetching fresh data from football-data.org");
    let matches: FootballMatch[];
    try {
      matches = await fetchFromAPI(apiKey, dateFrom, dateTo);
    } catch (apiErr) {
      console.error("API fetch failed:", apiErr);
      return new Response(
        JSON.stringify({
          error: "Football data API error",
          message: apiErr instanceof Error ? apiErr.message : "API 호출 실패",
        }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const plMatches = matches.filter(
      (m) => m.competition.name === "Premier League" || m.competition.code === "PL"
    );

    console.log(`Filtered to ${plMatches.length} Premier League matches`);

    const fixtures = plMatches.map((m) => {
      const isChelseaHome = m.homeTeam.id === CHELSEA_TEAM_ID;

      return {
        match_id: m.id,
        competition_name: m.competition.name,
        competition_id: m.competition.id,
        home_team_id: m.homeTeam.id,
        home_team_name: m.homeTeam.name,
        home_team_short: m.homeTeam.shortName,
        home_team_tla: m.homeTeam.tla,
        home_team_crest: m.homeTeam.crest,
        away_team_id: m.awayTeam.id,
        away_team_name: m.awayTeam.name,
        away_team_short: m.awayTeam.shortName,
        away_team_tla: m.awayTeam.tla,
        away_team_crest: m.awayTeam.crest,
        utc_date: m.utcDate,
        status: m.status,
        matchday: m.matchday,
        stage: m.stage,
        home_score: m.score.fullTime.home,
        away_score: m.score.fullTime.away,
        winner: m.score.winner,
        duration: m.score.duration,
        venue: getVenue(m.homeTeam.name, m.awayTeam.name, m),
        referees: m.referees || [],
        last_updated: m.lastUpdated,
        updated_at: new Date().toISOString(),
      };
    });

    // Upsert fixtures into cache
    if (fixtures.length > 0) {
      const { error: upsertError } = await supabase
        .from("fixtures_cache")
        .upsert(fixtures, { onConflict: "match_id" });

      if (upsertError) {
        console.error("Cache upsert error:", upsertError);
      } else {
        console.log(`Cached ${fixtures.length} fixtures`);
      }
    }

    return new Response(
      JSON.stringify({
        fixtures,
        source: "api",
        total: fixtures.length,
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error("Unhandled edge function error:", error);
    return new Response(
      JSON.stringify({
        error: "Internal server error",
        message: error instanceof Error ? error.message : "알 수 없는 오류가 발생했습니다.",
      }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
