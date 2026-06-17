import { useState, useRef } from 'react';

interface DetectedPattern {
  label: string;
  matches: string[];
}

interface MentionedJournalist {
  id: number;
  name: string;
  affiliation: string;
  tier: number;
  reliability_score: number;
}

interface ArticleAnalysis {
  credibility_score: number;
  tier: number;
  verdict: string;
  analysis_summary: string;
  word_count: number;
  sentence_count: number;
  detected_patterns: DetectedPattern[];
  risk_percentage: number;
  mentioned_journalists: MentionedJournalist[];
  unknown_mentions: string[];
}

interface Props {
  onAnalyze: (text: string) => void;
  loading: boolean;
  result: ArticleAnalysis | null;
  error: string;
  onReset: () => void;
}

const tierBadgeClass = (tier: number) => {
  const config: Record<number, string> = {
    1: 'bg-accent-500 text-white',
    2: 'bg-primary-500 text-white',
    3: 'bg-secondary-500 text-white',
    4: 'bg-foreground-400 text-white',
    5: 'bg-foreground-700 text-white',
  };
  return config[tier] || config[3];
};

const tierLabel = (tier: number) => {
  const labels: Record<number, string> = {
    1: '신뢰',
    2: '비교적 신뢰',
    3: '주의',
    4: '의심',
    5: '찌라시',
  };
  return labels[tier] || '미확인';
};

const patternColor = (weight: number) => {
  if (weight >= 15) return 'border-red-300 bg-red-50 text-red-700';
  if (weight >= 10) return 'border-amber-300 bg-amber-50 text-amber-700';
  return 'border-yellow-300 bg-yellow-50 text-yellow-700';
};

export default function ArticleAnalyzer({ onAnalyze, loading, result, error, onReset }: Props) {
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handlePaste = () => {
    navigator.clipboard.readText().then((clipText) => {
      setText(clipText);
    }).catch(() => {});
  };

  const handleClear = () => {
    setText('');
    textareaRef.current?.focus();
  };

  const handleSubmit = () => {
    if (text.trim().length < 30) return;
    onAnalyze(text.trim());
  };

  const handleReset = () => {
    setText('');
    onReset();
  };

  const charCount = text.length;
  const isValid = charCount >= 30;
  const showInput = !result && !error;

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Error state */}
      {error && !loading && (
        <div className="text-center py-10 space-y-4 animate-fade-in-up">
          <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-red-50">
            <i className="ri-error-warning-line text-red-400 text-3xl"></i>
          </div>
          <div>
            <p className="text-foreground-700 text-sm font-semibold mb-1" style={{ fontFamily: 'var(--font-label)' }}>
              분석 실패
            </p>
            <p className="text-foreground-500 text-xs" style={{ fontFamily: 'var(--font-body)' }}>
              {error}
            </p>
          </div>
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent-500 text-white text-xs font-semibold hover:bg-accent-600 transition-colors cursor-pointer whitespace-nowrap"
            style={{ fontFamily: 'var(--font-label)' }}
          >
            <i className="ri-refresh-line"></i>
            다시 시도
          </button>
        </div>
      )}

      {/* Input Area */}
      {showInput && (
        <div className="space-y-4">
          <div className="relative">
            <textarea
              ref={textareaRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={`찌라시 의심 기사 원문을 여기에 붙여넣으세요...

예시:
"복수의 소식통에 따르면, 첼시가 이번 여름 이적시장에서 초대형 영입을 준비 중이다. 익명의 관계자는 구단이 이미 개인 합의를 완료했으며, 이번 주 내로 공식 발표가 있을 것이라고 전했다. 충격적인 이적료는 약 1억 5000만 파운드 수준으로 알려졌다..."

AI가 문맥을 분석하여 신뢰도를 판독합니다.`}
              className="w-full h-56 p-4 rounded-xl bg-white border border-background-200 text-foreground-800 text-sm resize-none placeholder:text-foreground-300 focus:outline-none focus:ring-2 focus:ring-accent-400 transition-all"
              style={{ fontFamily: 'var(--font-body)', lineHeight: '1.7' }}
            />
            <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent-100/80">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-500 animate-pulse"></div>
              <span className="text-accent-600 text-[9px] font-semibold uppercase tracking-wider" style={{ fontFamily: 'var(--font-label)' }}>
                AI Reader
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={handlePaste}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-foreground-500 hover:text-accent-600 hover:bg-accent-50 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                style={{ fontFamily: 'var(--font-label)' }}
              >
                <i className="ri-clipboard-line"></i>
                붙여넣기
              </button>
              {text && (
                <button
                  onClick={handleClear}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-foreground-400 hover:text-foreground-600 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  style={{ fontFamily: 'var(--font-label)' }}
                >
                  <i className="ri-delete-bin-line"></i>
                  지우기
                </button>
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-[10px] ${charCount > 0 && charCount < 30 ? 'text-red-500' : 'text-foreground-400'}`} style={{ fontFamily: 'var(--font-label)' }}>
                {charCount}/30자 최소
              </span>
              <button
                onClick={handleSubmit}
                disabled={!isValid || loading}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  isValid && !loading
                    ? 'bg-accent-500 hover:bg-accent-600'
                    : 'bg-foreground-300 cursor-not-allowed'
                }`}
                style={{ fontFamily: 'var(--font-label)' }}
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    AI 분석 중...
                  </>
                ) : (
                  <>
                    <i className="ri-radar-line"></i>
                    분석 시작
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Loading state */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-12">
          <div className="relative mb-6">
            <div className="absolute inset-0 w-16 h-16 rounded-full border-2 border-accent-500/30 animate-ping" style={{ animationDuration: '1.5s' }}></div>
            <div className="relative w-16 h-16 flex items-center justify-center rounded-full bg-accent-100">
              <i className="ri-radar-line text-accent-600 text-xl"></i>
            </div>
          </div>
          <div className="space-y-2 text-center">
            <p className="text-foreground-600 text-sm font-medium" style={{ fontFamily: 'var(--font-label)' }}>
              기사 신뢰도 분석 중<span className="animate-typing-blink text-accent-500">|</span>
            </p>
            <div className="w-48 h-1 bg-background-200 rounded-full overflow-hidden mx-auto">
              <div className="h-full bg-accent-500 animate-data-flow rounded-full" style={{ width: '100%' }}></div>
            </div>
            <div className="flex flex-col gap-0.5 text-foreground-400 text-[10px]" style={{ fontFamily: 'var(--font-label)' }}>
              <span className="opacity-70">· 텍스트 패턴 분석</span>
              <span className="opacity-50">· 기자 신뢰도 교차 검증</span>
              <span className="opacity-30">· 찌라시 지표 계산</span>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      {result && !loading && (
        <div className="space-y-5 animate-fade-in-up">
          <div className="relative border-2 border-accent-500/30 rounded-xl overflow-hidden bg-background-50">
            <div className="bg-secondary-950 px-4 py-2.5 flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
              </div>
              <span className="text-background-300 text-[10px] font-mono" style={{ fontFamily: 'var(--font-label)' }}>
                ai-rumor-detector — analysis complete
              </span>
              <span className="text-accent-500 text-[10px] font-mono ml-auto" style={{ fontFamily: 'var(--font-label)' }}>
                <span className="animate-typing-blink">●</span> LIVE
              </span>
            </div>

            <div className="p-5">
              <div className="flex flex-col sm:flex-row items-center gap-5 mb-5">
                <div className="relative w-24 h-24 shrink-0">
                  <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
                    <circle cx="48" cy="48" r="42" fill="none" stroke="oklch(var(--background-200))" strokeWidth="8" />
                    <circle
                      cx="48" cy="48" r="42"
                      fill="none"
                      stroke={result.credibility_score >= 70 ? 'oklch(var(--accent-500))' : result.credibility_score >= 50 ? 'oklch(var(--primary-500))' : 'oklch(0.5 0.15 30)'}
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={`${(result.credibility_score / 100) * 264} 264`}
                      className="transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={`text-2xl font-black ${result.credibility_score >= 70 ? 'text-accent-600' : result.credibility_score >= 50 ? 'text-primary-600' : 'text-red-500'}`} style={{ fontFamily: 'var(--font-heading)' }}>
                      {result.credibility_score}
                    </span>
                    <span className="text-foreground-400 text-[9px]" style={{ fontFamily: 'var(--font-label)' }}>신뢰도</span>
                  </div>
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <span className={`inline-block text-xs font-bold px-3 py-0.5 rounded-full ${tierBadgeClass(result.tier)} mb-2`} style={{ fontFamily: 'var(--font-label)' }}>
                    Tier {result.tier} · {tierLabel(result.tier)}
                  </span>
                  <p className="text-foreground-700 text-sm leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                    {result.verdict}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-white rounded-lg p-2.5 text-center border border-background-200">
                  <span className="text-foreground-400 text-[9px] block" style={{ fontFamily: 'var(--font-label)' }}>분석 단어</span>
                  <span className="text-foreground-800 text-sm font-bold" style={{ fontFamily: 'var(--font-heading)' }}>{result.word_count}</span>
                </div>
                <div className="bg-white rounded-lg p-2.5 text-center border border-background-200">
                  <span className="text-foreground-400 text-[9px] block" style={{ fontFamily: 'var(--font-label)' }}>의심 지표</span>
                  <span className="text-red-500 text-sm font-bold" style={{ fontFamily: 'var(--font-heading)' }}>{result.detected_patterns.length}건</span>
                </div>
                <div className="bg-white rounded-lg p-2.5 text-center border border-background-200">
                  <span className="text-foreground-400 text-[9px] block" style={{ fontFamily: 'var(--font-label)' }}>찌라시 위험도</span>
                  <span className={`text-sm font-bold ${result.risk_percentage >= 60 ? 'text-red-500' : result.risk_percentage >= 30 ? 'text-amber-500' : 'text-green-500'}`} style={{ fontFamily: 'var(--font-heading)' }}>
                    {result.risk_percentage}%
                  </span>
                </div>
              </div>

              {result.detected_patterns.length > 0 && (
                <div className="mb-4">
                  <div className="flex items-center gap-1.5 mb-2">
                    <i className="ri-alert-line text-amber-500 text-sm"></i>
                    <span className="text-foreground-700 text-xs font-semibold" style={{ fontFamily: 'var(--font-label)' }}>
                      감지된 찌라시 패턴
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {result.detected_patterns.map((p, i) => (
                      <div key={i} className={`flex items-start gap-2 px-3 py-2 rounded-lg border ${patternColor(p.matches.length * 5)}`}>
                        <span className="text-[10px] font-semibold shrink-0 mt-0.5" style={{ fontFamily: 'var(--font-label)' }}>{p.label}</span>
                        <div className="flex flex-wrap gap-1">
                          {p.matches.map((m, j) => (
                            <span key={j} className="text-[10px] px-1.5 py-0.5 rounded bg-white/60" style={{ fontFamily: 'var(--font-body)' }}>
                              {m}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {result.mentioned_journalists.length > 0 && (
                <div className="mb-4">
                  <div className="flex items-center gap-1.5 mb-2">
                    <i className="ri-user-search-line text-foreground-500 text-sm"></i>
                    <span className="text-foreground-700 text-xs font-semibold" style={{ fontFamily: 'var(--font-label)' }}>
                      언급된 기자 신뢰도
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {result.mentioned_journalists.map((j) => (
                      <div key={j.id} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-background-200">
                        <span className="text-foreground-700 text-xs font-medium" style={{ fontFamily: 'var(--font-body)' }}>{j.name}</span>
                        <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${tierBadgeClass(j.tier)}`} style={{ fontFamily: 'var(--font-label)' }}>
                          T{j.tier}
                        </span>
                        <span className="text-foreground-400 text-[9px]" style={{ fontFamily: 'var(--font-label)' }}>{j.reliability_score}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-secondary-950 rounded-lg p-4">
                <div className="flex items-center gap-1.5 mb-3">
                  <span className="text-green-400 text-[10px] font-mono">$ ai-detect --mode=deep</span>
                  <span className="animate-typing-blink text-green-400 font-mono text-[10px]">█</span>
                </div>
                <p className="text-background-200 text-xs leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                  {result.analysis_summary}
                </p>
                <div className="mt-3 flex items-center gap-1.5 text-green-400/60 text-[10px] font-mono">
                  <span>●</span>
                  <span>Detection complete — {new Date().toISOString().slice(0, 19).replace('T', ' ')}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs text-foreground-500 hover:text-accent-600 transition-colors cursor-pointer whitespace-nowrap"
              style={{ fontFamily: 'var(--font-label)' }}
            >
              <i className="ri-refresh-line"></i>
              다른 기사 분석하기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}