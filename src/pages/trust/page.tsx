import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useEffect, useState, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import JournalistCard from './components/JournalistCard';
import TierLegend from './components/TierLegend';
import AiScanningOverlay from './components/AiScanningOverlay';
import AiAnalyzingOverlay from './components/AiAnalyzingOverlay';
import ArticleAnalyzer from './components/ArticleAnalyzer';

interface JournalistData {
  id: number;
  name: string;
  affiliation: string;
  tier: number;
  reliability_score: number;
  transfer_accuracy: number;
  analysis_summary: string;
  detailed_analysis: string;
  notable_scoops: Array<{ scoop: string; result: string }>;
  specialties: string;
  image_url: string | null;
  search_count: number;
}

interface AiAnalysis {
  name: string;
  affiliation: string;
  estimated_tier: number;
  estimated_reliability: number;
  estimated_transfer_accuracy: number;
  analysis: string;
  disclaimer: boolean;
}

interface ArticleAnalysisResult {
  credibility_score: number;
  tier: number;
  verdict: string;
  analysis_summary: string;
  word_count: number;
  sentence_count: number;
  detected_patterns: Array<{ label: string; matches: string[] }>;
  risk_percentage: number;
  mentioned_journalists: Array<{
    id: number;
    name: string;
    affiliation: string;
    tier: number;
    reliability_score: number;
  }>;
  unknown_mentions: string[];
}

type PageMode = 'search' | 'article';

export default function TrustPage() {
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState<PageMode>('search');
  const [allJournalists, setAllJournalists] = useState<JournalistData[]>([]);
  const [filteredJournalists, setFilteredJournalists] = useState<JournalistData[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [aiResult, setAiResult] = useState<AiAnalysis | null>(null);
  const [searching, setSearching] = useState(false);
  const [showAiResult, setShowAiResult] = useState(false);
  const [articleLoading, setArticleLoading] = useState(false);
  const [articleResult, setArticleResult] = useState<ArticleAnalysisResult | null>(null);
  const searchTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const initialLoad = useRef(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const { data, error: fetchError } = await supabase
          .from('journalist_credibility')
          .select('*')
          .order('tier', { ascending: true })
          .order('reliability_score', { ascending: false });

        if (fetchError) throw fetchError;
        setAllJournalists(data || []);

        const qParam = searchParams.get('q');
        if (qParam && initialLoad.current) {
          initialLoad.current = false;
          setSearchQuery(qParam);
          const q = qParam.trim().toLowerCase();
          const local = (data || []).filter(
            (j: JournalistData) =>
              j.name.toLowerCase().includes(q) ||
              j.affiliation.toLowerCase().includes(q) ||
              (j.specialties && j.specialties.toLowerCase().includes(q))
          );
          setFilteredJournalists(local);
        } else {
          setFilteredJournalists(data || []);
        }
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : '데이터를 불러오는데 실패했습니다.');
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [searchParams]);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    setAiResult(null);
    setShowAiResult(false);

    if (searchTimeout.current) clearTimeout(searchTimeout.current);

    if (!query.trim()) {
      setFilteredJournalists(allJournalists);
      return;
    }

    const q = query.trim().toLowerCase();
    const localResults = allJournalists.filter(
      (j) =>
        j.name.toLowerCase().includes(q) ||
        j.affiliation.toLowerCase().includes(q) ||
        (j.specialties && j.specialties.toLowerCase().includes(q))
    );
    setFilteredJournalists(localResults);

    if (localResults.length === 0) {
      searchTimeout.current = setTimeout(async () => {
        setSearching(true);
        try {
          const response = await fetch(
            'https://7pt85lbn5kyjcfvbsi6p.helloreaddy.com/functions/v1/analyze-journalist',
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ query: q, mode: 'search' }),
            }
          );
          const result = await response.json();
          if (result.ai_analysis) {
            await new Promise((r) => setTimeout(r, 500));
            setAiResult(result.ai_analysis);
            setShowAiResult(true);
          }
        } catch {
          // silently fail
        } finally {
          setSearching(false);
        }
      }, 600);
    }
  }, [allJournalists]);

  const handleArticleAnalyze = async (articleText: string) => {
    setArticleLoading(true);
    setArticleResult(null);
    setError('');
    try {
      const response = await fetch(
        'https://7pt85lbn5kyjcfvbsi6p.helloreaddy.com/functions/v1/analyze-journalist',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ mode: 'article', article: articleText }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        let errorMsg = `서버 오류 (${response.status})`;
        try {
          const errJson = JSON.parse(errorText);
          errorMsg = errJson.error || errJson.message || errorMsg;
        } catch {
          // JSON parse failed, use default error message
        }
        setError(errorMsg);
        return;
      }

      const result = await response.json();
      if (result.error) {
        setError(result.error);
      } else if (result.article_analysis) {
        await new Promise((r) => setTimeout(r, 800));
        setArticleResult(result.article_analysis);
      } else {
        setError('분석 결과를 받지 못했습니다. 다시 시도해주세요.');
      }
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : '네트워크 오류가 발생했습니다. 인터넷 연결을 확인해주세요.');
    } finally {
      setArticleLoading(false);
    }
  };

  const handleModeSwitch = (newMode: PageMode) => {
    setMode(newMode);
    setSearchQuery('');
    setAiResult(null);
    setShowAiResult(false);
    setArticleResult(null);
    setError('');
    setFilteredJournalists(allJournalists);
  };

  const tierBadge = (tier: number) => {
    const config: Record<number, string> = {
      1: 'bg-accent-500 text-white',
      2: 'bg-primary-500 text-white',
      3: 'bg-secondary-500 text-white',
      4: 'bg-foreground-400 text-white',
      5: 'bg-foreground-700 text-white',
    };
    return config[tier] || config[3];
  };

  const isSearchMode = mode === 'search';
  const isArticleMode = mode === 'article';

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      {/* Hero */}
      <section className="relative h-80 md:h-[420px] overflow-hidden">
        <img
          src="https://readdy.ai/api/search-image?query=Modern%20minimalist%20abstract%20geometric%20background%20with%20layered%20gradients%2C%20subtle%20data%20visualization%20patterns%2C%20clean%20editorial%20meeting%20room%20aesthetic%2C%20warm%20neutral%20tones%20with%20deep%20navy%20accents%2C%20professional%20journalism%20atmosphere%2C%20soft%20diffused%20lighting%2C%20high%20end%20magazine%20office%20style&width=1800&height=840&seq=trust-hero-bg&orientation=landscape"
          alt="기자 신뢰도 분석"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/70"></div>
        <AiScanningOverlay />

        <div className="absolute inset-0 z-[3] flex flex-col items-center justify-center text-center px-6">
          {/* AI Badge */}
          <div className="flex items-center gap-2 mb-4 animate-ai-border border border-accent-500/50 rounded-full px-4 py-1.5 bg-black/30 backdrop-blur-sm">
            <div className="relative w-2 h-2">
              <span className="absolute inset-0 rounded-full bg-accent-400 animate-ping"></span>
              <span className="absolute inset-0 rounded-full bg-accent-400"></span>
            </div>
            <span className="text-accent-400 text-[10px] font-semibold uppercase tracking-[0.25em]" style={{ fontFamily: 'var(--font-label)' }}>
              {isSearchMode ? 'AI-Powered Analysis' : 'AI Rumor Detector'}
            </span>
          </div>

          <h1 className="text-white text-4xl md:text-6xl mb-3" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.02em' }}>
            {isSearchMode ? (
              <>기자 신뢰도 <span className="text-accent-400">분석</span></>
            ) : (
              <>찌라시 <span className="text-accent-400">판독기</span></>
            )}
          </h1>
          <p className="text-white/60 text-sm md:text-base max-w-md mb-8" style={{ fontFamily: 'var(--font-body)' }}>
            {isSearchMode
              ? 'AI가 수천 건의 보도 데이터를 분석해 기자별 신뢰도를 실시간으로 평가합니다'
              : '의심되는 기사 원문을 붙여넣으면 AI가 문맥을 분석하여 찌라시 여부를 판독합니다'
            }
          </p>

          {/* Search mode input */}
          {isSearchMode && (
            <div className="relative w-full max-w-lg">
              <div className={`relative transition-all duration-500 ${searchQuery ? 'animate-pulse-glow rounded-full' : ''}`}>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="기자 이름을 검색하세요 (예: Fabrizio Romano)"
                  className="w-full pl-11 pr-4 py-3.5 rounded-full bg-white/95 text-foreground-800 text-sm placeholder:text-foreground-400 border-0 focus:outline-none focus:ring-2 focus:ring-accent-400 transition-all"
                  style={{ fontFamily: 'var(--font-body)' }}
                />
                <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-foreground-400 text-lg"></i>
                {searchQuery && (
                  <button
                    onClick={() => handleSearch('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center rounded-full bg-foreground-200 hover:bg-foreground-300 transition-colors cursor-pointer"
                  >
                    <i className="ri-close-line text-foreground-500 text-xs"></i>
                  </button>
                )}
              </div>
              {searchQuery && (
                <p className="text-white/40 text-[10px] mt-2 text-center" style={{ fontFamily: 'var(--font-label)' }}>
                  AI가 실시간으로 데이터를 분석하고 있습니다
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Mode Switcher — below hero */}
      <section className="bg-background-50 border-b border-background-200">
        <div className="max-w-5xl mx-auto px-6 md:px-12 py-7 flex flex-col sm:flex-row items-center justify-between gap-5">
          {/* Segmented Control */}
          <div className="flex items-center bg-background-200/70 rounded-full p-1">
            <button
              onClick={() => handleModeSwitch('search')}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                isSearchMode
                  ? 'bg-white text-foreground-900 shadow-sm'
                  : 'text-foreground-500 hover:text-foreground-700'
              }`}
              style={{ fontFamily: 'var(--font-label)' }}
            >
              <i className="ri-search-line mr-1.5"></i>
              기자 검색
            </button>
            <button
              onClick={() => handleModeSwitch('article')}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                isArticleMode
                  ? 'bg-white text-foreground-900 shadow-sm'
                  : 'text-foreground-500 hover:text-foreground-700'
              }`}
              style={{ fontFamily: 'var(--font-label)' }}
            >
              <i className="ri-radar-line mr-1.5"></i>
              찌라시 판독
            </button>
          </div>

          {/* Subtitle */}
          <p className="text-foreground-400 text-xs" style={{ fontFamily: 'var(--font-label)' }}>
            {isSearchMode
              ? '검증된 기자 데이터베이스 기반 신뢰도 조회'
              : 'AI 문맥 분석 기반 찌라시 탐지 시스템'
            }
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-10 md:py-16 bg-background-50">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-6 h-6 border-2 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <i className="ri-error-warning-line text-4xl text-foreground-300 block mb-3"></i>
              <p className="text-foreground-500 text-sm" style={{ fontFamily: 'var(--font-body)' }}>{error}</p>
            </div>
          ) : (
            <>
              {/* ===== SEARCH MODE ===== */}
              {isSearchMode && (
                <>
                  <TierLegend />

                  {searchQuery && filteredJournalists.length > 0 && (
                    <p className="text-foreground-500 text-xs mb-4 mt-6" style={{ fontFamily: 'var(--font-label)' }}>
                      &ldquo;{searchQuery}&rdquo; 검색 결과 {filteredJournalists.length}명
                    </p>
                  )}

                  <AiAnalyzingOverlay visible={searching} />

                  {showAiResult && aiResult && !searching && (
                    <div className="mb-8 mt-6 animate-fade-in">
                      <div className="relative border-2 border-accent-500/30 rounded-lg overflow-hidden bg-background-50">
                        <div className="bg-secondary-950 px-4 py-2.5 flex items-center gap-3">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                            <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                          </div>
                          <span className="text-background-300 text-[10px] font-mono" style={{ fontFamily: 'var(--font-label)' }}>
                            ai-credibility-engine — analysis complete
                          </span>
                          <span className="text-accent-500 text-[10px] font-mono ml-auto" style={{ fontFamily: 'var(--font-label)' }}>
                            <span className="animate-typing-blink">●</span> LIVE
                          </span>
                        </div>
                        <div className="p-5">
                          <div className="flex items-center gap-2 mb-4">
                            <div className="w-7 h-7 flex items-center justify-center rounded-full bg-accent-100">
                              <i className="ri-robot-line text-accent-600 text-sm"></i>
                            </div>
                            <div>
                              <span className="text-foreground-800 text-sm font-semibold" style={{ fontFamily: 'var(--font-label)' }}>
                                AI 분석 결과
                              </span>
                              <span className="text-accent-600 text-[10px] font-medium bg-accent-100 px-2 py-0.5 rounded-full ml-2" style={{ fontFamily: 'var(--font-label)' }}>
                                추정치
                              </span>
                            </div>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                            <div className="bg-white rounded-lg p-3 text-center border border-background-200">
                              <span className="text-foreground-400 text-[10px] block mb-1" style={{ fontFamily: 'var(--font-label)' }}>추정 등급</span>
                              <span className={`text-sm font-bold px-3 py-0.5 rounded-full inline-block ${tierBadge(aiResult.estimated_tier)}`} style={{ fontFamily: 'var(--font-label)' }}>
                                Tier {aiResult.estimated_tier}
                              </span>
                            </div>
                            <div className="bg-white rounded-lg p-3 text-center border border-background-200">
                              <span className="text-foreground-400 text-[10px] block mb-1" style={{ fontFamily: 'var(--font-label)' }}>추정 신뢰도</span>
                              <span className="text-foreground-800 text-lg font-bold" style={{ fontFamily: 'var(--font-heading)' }}>{aiResult.estimated_reliability}%</span>
                            </div>
                            <div className="bg-white rounded-lg p-3 text-center border border-background-200">
                              <span className="text-foreground-400 text-[10px] block mb-1" style={{ fontFamily: 'var(--font-label)' }}>추정 이적 정확도</span>
                              <span className="text-foreground-800 text-lg font-bold" style={{ fontFamily: 'var(--font-heading)' }}>{aiResult.estimated_transfer_accuracy}%</span>
                            </div>
                          </div>
                          <div className="bg-secondary-950 rounded-lg p-4">
                            <div className="flex items-center gap-1.5 mb-3">
                              <span className="text-green-400 text-[10px] font-mono">$ ai-analyze --target=&quot;{aiResult.name}&quot;</span>
                              <span className="animate-typing-blink text-green-400 font-mono text-[10px]">█</span>
                            </div>
                            <p className="text-background-200 text-xs leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                              {aiResult.analysis}
                            </p>
                            <div className="mt-3 flex items-center gap-1.5 text-green-400/60 text-[10px] font-mono">
                              <span>●</span>
                              <span>Analysis complete — {new Date().toISOString().slice(0, 19).replace('T', ' ')}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {searchQuery && filteredJournalists.length === 0 && !aiResult && !searching && (
                    <div className="text-center py-16">
                      <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-background-100 mb-4">
                        <i className="ri-search-line text-foreground-400 text-2xl"></i>
                      </div>
                      <p className="text-foreground-500 text-sm" style={{ fontFamily: 'var(--font-body)' }}>
                        검색 결과가 없습니다. 다른 이름으로 검색해보세요.
                      </p>
                    </div>
                  )}

                  {filteredJournalists.length > 0 && (
                    <div className="grid grid-cols-1 gap-4 mt-6">
                      {filteredJournalists.map((journalist) => (
                        <JournalistCard key={journalist.id} data={journalist} />
                      ))}
                    </div>
                  )}

                  {!searchQuery && filteredJournalists.length > 0 && (
                    <div className="mt-10 pt-8 border-t border-background-200">
                      <div className="flex items-center gap-2 mb-5">
                        <div className="w-6 h-6 flex items-center justify-center rounded-full bg-accent-100">
                          <i className="ri-fire-line text-accent-600 text-sm"></i>
                        </div>
                        <h3 className="text-foreground-800 text-sm font-semibold" style={{ fontFamily: 'var(--font-label)' }}>
                          가장 신뢰받는 기자
                        </h3>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {filteredJournalists
                          .filter((j) => j.tier <= 2)
                          .sort((a, b) => b.reliability_score - a.reliability_score)
                          .slice(0, 4)
                          .map((j) => (
                            <div
                              key={j.id}
                              onClick={() => {
                                setSearchQuery(j.name);
                                handleSearch(j.name);
                              }}
                              className="flex items-center gap-3 p-3 bg-white border border-background-200 rounded-lg cursor-pointer hover:border-accent-400 transition-all group"
                            >
                              <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 bg-background-100 border border-background-200 flex items-center justify-center">
                                {j.image_url ? (
                                  <img src={j.image_url} alt={j.name} className="w-full h-full object-cover" />
                                ) : (
                                  <i className="ri-user-line text-foreground-400"></i>
                                )}
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-foreground-800 text-sm font-medium truncate group-hover:text-accent-600 transition-colors" style={{ fontFamily: 'var(--font-body)' }}>
                                    {j.name}
                                  </span>
                                  <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${tierBadge(j.tier)} whitespace-nowrap`} style={{ fontFamily: 'var(--font-label)' }}>
                                    T{j.tier}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 mt-0.5">
                                  <span className="text-foreground-400 text-[10px] truncate" style={{ fontFamily: 'var(--font-label)' }}>{j.affiliation}</span>
                                  <span className="text-accent-600 text-[10px] font-bold" style={{ fontFamily: 'var(--font-label)' }}>{j.reliability_score}%</span>
                                </div>
                              </div>
                              <i className="ri-arrow-right-line text-foreground-300 group-hover:text-accent-500 transition-colors"></i>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* ===== ARTICLE MODE ===== */}
              {isArticleMode && (
                <div className="mt-2">
                  <ArticleAnalyzer
                    onAnalyze={handleArticleAnalyze}
                    loading={articleLoading}
                    result={articleResult}
                    error={error}
                    onReset={() => {
                      setArticleResult(null);
                      setError('');
                    }}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}