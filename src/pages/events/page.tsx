import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useEffect, useRef, useState, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase';

interface FixtureData {
  id: number;
  match_id: number;
  competition_name: string;
  competition_id: number;
  home_team_id: number;
  home_team_name: string;
  home_team_short: string;
  home_team_tla: string;
  home_team_crest: string;
  away_team_id: number;
  away_team_name: string;
  away_team_short: string;
  away_team_tla: string;
  away_team_crest: string;
  utc_date: string;
  status: string;
  matchday: number;
  stage: string;
  home_score: number | null;
  away_score: number | null;
  winner: string | null;
  duration: string;
  venue: string;
  referees: any[];
  last_updated: string;
}

interface DisplayEvent {
  id: number;
  category: 'viewing' | 'fixtures';
  title: string;
  date: string;
  location: string;
  desc: string;
  status: string;
  image: string;
  homeTeam?: string;
  awayTeam?: string;
  homeTla?: string;
  awayTla?: string;
  homeScore?: number | null;
  awayScore?: number | null;
  matchId?: number;
  crestHome?: string;
  crestAway?: string;
}

function useVisible() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

const eventCategories = [
  { id: 'all', label: '전체' },
  { id: 'viewing', label: '단체 관람' },
  { id: 'fixtures', label: '경기 일정' },
];

const viewingEvents: DisplayEvent[] = [
  {
    id: 1,
    category: 'viewing',
    title: '2026 챔피언스리그 결승 단체 관람',
    date: '2026.05.31',
    location: '강남 CGV 스포츠바',
    desc: '챔피언스리그 결승전을 함께 관람하는 대규모 단체 관람 행사입니다.',
    status: '예정',
    image: 'https://readdy.ai/api/search-image?query=Sports%20bar%20Chelsea%20fans%20watching%20Champions%20League%20final%20together%2C%20big%20screen%20TV%2C%20blue%20jerseys%2C%20excited%20Korean%20crowd%2C%20warm%20bar%20lighting%2C%20cheerful%20celebration%20atmosphere&width=600&height=400&seq=chelsea-event-viewing-cl-2026&orientation=landscape',
  },
  {
    id: 4,
    category: 'viewing',
    title: '프리미어리그 더비 매치 관람',
    date: '2026.04.05',
    location: '이태원 스포츠 펍',
    desc: '런던 더비! 중요한 프리미어리그 경기를 함께 즐겨요.',
    status: '완료',
    image: 'https://readdy.ai/api/search-image?query=Chelsea%20fans%20cheering%20at%20Korean%20sports%20pub%2C%20blue%20scarves%20waving%2C%20London%20derby%20match%20on%20screen%2C%20vibrant%20atmosphere%2C%20warm%20pub%20setting&width=600&height=400&seq=chelsea-event-viewing-derby-2026&orientation=landscape',
  },
];

function formatDateKST(utcDate: string): string {
  const d = new Date(utcDate);
  const kst = new Date(d.getTime() + 9 * 60 * 60 * 1000);
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  const y = kst.getFullYear();
  const m = String(kst.getMonth() + 1).padStart(2, '0');
  const day = String(kst.getDate()).padStart(2, '0');
  const dow = days[kst.getDay()];
  const hh = String(kst.getHours()).padStart(2, '0');
  const mm = String(kst.getMinutes()).padStart(2, '0');
  return `${y}.${m}.${day} (${dow}) ${hh}:${mm}`;
}

function getStatusLabel(status: string): string {
  switch (status) {
    case 'SCHEDULED': return '예정';
    case 'TIMED': return '예정';
    case 'IN_PLAY': return '진행중';
    case 'PAUSED': return '일시중단';
    case 'FINISHED': return '완료';
    case 'POSTPONED': return '연기';
    case 'CANCELLED': return '취소';
    default: return status;
  }
}

function getKorTeamName(name: string): string {
  const map: Record<string, string> = {
    'Chelsea FC': '첼시',
    'Arsenal FC': '아스널',
    'Tottenham Hotspur FC': '토트넘',
    'Manchester City FC': '맨시티',
    'Manchester United FC': '맨유',
    'Liverpool FC': '리버풀',
    'Newcastle United FC': '뉴캐슬',
    'Aston Villa FC': '아스톤 빌라',
    'Brighton & Hove Albion FC': '브라이튼',
    'West Ham United FC': '웨스트햄',
    'Crystal Palace FC': '크리스탈 팰리스',
    'Everton FC': '에버튼',
    'Fulham FC': '풀럼',
    'Wolverhampton Wanderers FC': '울버햄튼',
    'Nottingham Forest FC': '노팅엄 포레스트',
    'Brentford FC': '브렌트포드',
    'AFC Bournemouth': '본머스',
    'Southampton FC': '사우샘프턴',
    'Leicester City FC': '레스터 시티',
    'Leeds United FC': '리즈 유나이티드',
    'Ipswich Town FC': '입스위치 타운',
  };
  return map[name] || name;
}

function generateLocation(homeTeamName: string, isChelseaHome: boolean): string {
  if (isChelseaHome) return '스탬포드 브릿지 (홈)';
  const map: Record<string, string> = {
    'Arsenal FC': '에미레이츠 (원정)',
    'Tottenham Hotspur FC': '토트넘 홋스퍼 스타디움 (원정)',
    'Manchester City FC': '에티하드 (원정)',
    'Manchester United FC': '올드 트래포드 (원정)',
    'Liverpool FC': '앤필드 (원정)',
    'Newcastle United FC': '세인트 제임스 파크 (원정)',
    'Aston Villa FC': '빌라 파크 (원정)',
    'Brighton & Hove Albion FC': '아멕스 스타디움 (원정)',
    'West Ham United FC': '런던 스타디움 (원정)',
    'Crystal Palace FC': '셀허스트 파크 (원정)',
    'Everton FC': '구디슨 파크 (원정)',
    'Fulham FC': '크레이븐 코티지 (원정)',
    'Wolverhampton Wanderers FC': '몰리뉴 (원정)',
    'Nottingham Forest FC': '시티 그라운드 (원정)',
    'Brentford FC': 'Gtech 커뮤니티 스타디움 (원정)',
    'AFC Bournemouth': '바이탈리티 스타디움 (원정)',
    'Southampton FC': '세인트 메리즈 (원정)',
    'Leicester City FC': '킹 파워 스타디움 (원정)',
    'Leeds United FC': '엘런드 로드 (원정)',
    'Ipswich Town FC': '포트먼 로드 (원정)',
  };
  return map[homeTeamName] || `${homeTeamName} (원정)`;
}

const fixtureImages = [
  'https://readdy.ai/api/search-image?query=Chelsea%20FC%20Premier%20League%20home%20match%20at%20Stamford%20Bridge%2C%20blue%20jerseys%20in%20action%2C%20intense%20competition%2C%20dramatic%20sports%20photography%2C%20professional%20soccer%20scene%2C%20evening%20floodlights%2C%20vibrant%20crowd%20energy&width=600&height=400&seq=chelsea-fixture-api-01&orientation=landscape',
  'https://readdy.ai/api/search-image?query=Chelsea%20FC%20away%20Premier%20League%20match%2C%20blue%20away%20kit%2C%20opponent%20stadium%20atmosphere%2C%20intense%20football%20action%2C%20professional%20soccer%20photography%2C%20dramatic%20evening%20lighting%2C%20competitive%20match%20scene&width=600&height=400&seq=chelsea-fixture-api-02&orientation=landscape',
  'https://readdy.ai/api/search-image?query=Premier%20League%20Chelsea%20FC%20match%20with%20packed%20stadium%2C%20blue%20flags%20waving%2C%20players%20battling%20for%20ball%2C%20floodlights%20at%20night%2C%20dramatic%20atmosphere%2C%20professional%20sports%20photography&width=600&height=400&seq=chelsea-fixture-api-03&orientation=landscape',
  'https://readdy.ai/api/search-image?query=Chelsea%20FC%20vs%20top%20six%20rival%20Premier%20League%2C%20blue%20jerseys%20vs%20red%2C%20intense%20derby%20atmosphere%2C%20floodlit%20stadium%2C%20tackle%20action%2C%20dramatic%20sports%20photography%2C%20professional%20soccer%20shot&width=600&height=400&seq=chelsea-fixture-api-04&orientation=landscape',
];

function getFixtureImage(matchId: number): string {
  return fixtureImages[matchId % fixtureImages.length];
}

const statusColor: Record<string, string> = {
  '예정': 'bg-primary-100 text-primary-700',
  '모집중': 'bg-accent-100 text-accent-700',
  '완료': 'bg-background-200 text-foreground-500',
  '진행중': 'bg-accent-100 text-accent-700',
  '연기': 'bg-secondary-100 text-secondary-700',
  '취소': 'bg-foreground-200 text-foreground-600',
  '일시중단': 'bg-secondary-100 text-secondary-700',
};

export default function EventsPage() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [fixtures, setFixtures] = useState<DisplayEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dataSource, setDataSource] = useState<string>('');
  const header = useVisible();
  const grid = useVisible();

  const fetchFixtures = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: fnError } = await supabase.functions.invoke('fetch-chelsea-fixtures', {
        body: {},
      });

      if (fnError) {
        // Try to extract the actual error message from the response
        let errorMessage = '경기 일정을 불러오는데 실패했습니다.';
        try {
          // FunctionsHttpError has a context with the response
          const errorContext = (fnError as any).context;
          if (errorContext) {
            const responseText = await errorContext.text?.();
            if (responseText) {
              const parsed = JSON.parse(responseText);
              errorMessage = parsed.message || parsed.error || errorMessage;
            }
          }
        } catch {
          // Fallback: try direct fetch to get the error
        }

        // Try direct fetch as fallback
        try {
          const supabaseUrl = import.meta.env.VITE_PUBLIC_SUPABASE_URL;
          const response = await fetch(`${supabaseUrl}/functions/v1/fetch-chelsea-fixtures`);
          if (response.ok) {
            const result = await response.json();
            if (result.fixtures) {
              setFixtures(mapFixturesToDisplay(result.fixtures));
              setDataSource(result.source || 'api');
              setError(null);
              setLoading(false);
              return;
            }
          } else {
            const errResult = await response.json().catch(() => null);
            if (errResult?.message) {
              errorMessage = errResult.message;
            }
          }
        } catch {
          // Direct fetch also failed, stick with the original error
        }

        setError(errorMessage);
        setLoading(false);
        return;
      }

      if (data?.fixtures) {
        setFixtures(mapFixturesToDisplay(data.fixtures));
        setDataSource(data.source || 'api');
      } else if (data?.error) {
        setError(data.message || data.error);
      }
    } catch (err: any) {
      console.error('Fetch fixtures error:', err);
      setError(err.message || '경기 일정을 불러오는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFixtures();
  }, [fetchFixtures]);

  function mapFixturesToDisplay(rawFixtures: FixtureData[]): DisplayEvent[] {
    return rawFixtures.map((f) => {
      const isChelseaHome = f.home_team_id === 61;
      const homeName = getKorTeamName(f.home_team_name);
      const awayName = getKorTeamName(f.away_team_name);
      const title = `${homeName} vs ${awayName}`;
      const location = generateLocation(f.home_team_name, isChelseaHome);
      const statusLabel = getStatusLabel(f.status);
      const image = getFixtureImage(f.match_id);

      return {
        id: f.match_id,
        category: 'fixtures' as const,
        title,
        date: formatDateKST(f.utc_date),
        location,
        desc: `${f.competition_name} ${f.matchday}라운드${f.stage !== 'REGULAR_SEASON' ? ` · ${f.stage}` : ''}${f.home_score !== null ? ` · 결과: ${homeName} ${f.home_score} - ${f.away_score} ${awayName}` : ''}`,
        status: statusLabel,
        image,
        homeTeam: homeName,
        awayTeam: awayName,
        homeTla: f.home_team_tla,
        awayTla: f.away_team_tla,
        homeScore: f.home_score,
        awayScore: f.away_score,
        matchId: f.match_id,
        crestHome: f.home_team_crest,
        crestAway: f.away_team_crest,
      };
    });
  }

  const allEvents = [...viewingEvents, ...fixtures];
  const filtered = activeCategory === 'all'
    ? allEvents
    : allEvents.filter((e) => e.category === activeCategory);

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      <section className="relative h-72 md:h-96 overflow-hidden">
        <img
          src="https://readdy.ai/api/search-image?query=Chelsea%20FC%20fans%20at%20event%2C%20celebration%20party%20blue%20decorations%2C%20Korean%20fans%20enjoying%20football%20event%2C%20festive%20atmosphere%2C%20stadium%20lights%2C%20moody%20dramatic%20photography&width=1800&height=600&seq=chelsea-events-hero-2026&orientation=landscape"
          alt="행사"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="text-accent-400 text-xs uppercase tracking-[0.3em] font-semibold mb-3" style={{ fontFamily: 'var(--font-label)' }}>
            Events
          </p>
          <h1 className="text-white text-5xl md:text-6xl" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.03em' }}>
            행사
          </h1>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background-50">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div
            ref={header.ref}
            className={`mb-10 transition-all duration-700 ${header.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="w-10 h-0.5 bg-accent-500 mb-4"></div>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
              <h2 className="text-3xl md:text-4xl text-foreground-950" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.02em' }}>
                함께하는 <span className="text-accent-500">활동들</span>
              </h2>
              <div className="flex items-center gap-2">
                {!loading && !error && dataSource === 'api' && (
                  <span className="flex items-center gap-1 text-xs text-foreground-400" style={{ fontFamily: 'var(--font-label)' }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-500"></span>
                    실시간 데이터
                  </span>
                )}
                <button
                  onClick={fetchFixtures}
                  disabled={loading}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-background-100 text-foreground-500 hover:bg-background-200 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50"
                  style={{ fontFamily: 'var(--font-label)' }}
                >
                  <i className={`ri-refresh-line text-sm ${loading ? 'animate-spin' : ''}`}></i>
                  새로고침
                </button>
              </div>
            </div>

            <div className="flex gap-2 flex-wrap">
              {eventCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    activeCategory === cat.id
                      ? 'bg-primary-500 text-white'
                      : 'bg-background-100 text-foreground-600 hover:bg-background-200'
                  }`}
                  style={{ fontFamily: 'var(--font-label)' }}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="mb-8 p-4 rounded-lg bg-secondary-100 border border-secondary-200 flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <div className="flex items-center gap-2 text-secondary-700 text-sm" style={{ fontFamily: 'var(--font-body)' }}>
                <i className="ri-information-line"></i>
                <span>{error}</span>
              </div>
              <button
                onClick={fetchFixtures}
                className="px-4 py-1.5 rounded-full text-xs font-medium bg-secondary-500 text-white hover:bg-secondary-600 transition-colors cursor-pointer whitespace-nowrap ml-auto"
                style={{ fontFamily: 'var(--font-label)' }}
              >
                다시 시도
              </button>
            </div>
          )}

          <div
            ref={grid.ref}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
          >
            {loading && activeCategory !== 'viewing' && (
              <>
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-background-50 border border-background-200 rounded-lg overflow-hidden animate-pulse">
                    <div className="h-44 bg-background-100"></div>
                    <div className="p-5 space-y-3">
                      <div className="h-3 bg-background-100 rounded w-1/3"></div>
                      <div className="h-4 bg-background-100 rounded w-3/4"></div>
                      <div className="h-3 bg-background-100 rounded w-1/2"></div>
                      <div className="h-3 bg-background-100 rounded w-full"></div>
                    </div>
                  </div>
                ))}
              </>
            )}

            {filtered.map((event, i) => {
              const isFixture = event.category === 'fixtures';
              const cardContent = (
                <>
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColor[event.status] || 'bg-background-200 text-foreground-500'}`} style={{ fontFamily: 'var(--font-label)' }}>
                        {event.status}
                      </span>
                    </div>
                    {isFixture && event.homeScore !== null && event.homeScore !== undefined && (
                      <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-sm rounded-md px-3 py-1.5 flex items-center gap-2">
                        <span className="text-white text-sm font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                          {event.homeTeam} {event.homeScore} - {event.awayScore} {event.awayTeam}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <i className="ri-calendar-line text-foreground-400 text-xs"></i>
                      <span className="text-foreground-500 text-xs" style={{ fontFamily: 'var(--font-label)' }}>{event.date}</span>
                    </div>
                    <h4 className="text-foreground-900 font-bold text-base mb-1 leading-snug" style={{ fontFamily: 'var(--font-body)' }}>
                      {event.title}
                    </h4>
                    <div className="flex items-center gap-1 mb-3">
                      <i className="ri-map-pin-line text-foreground-400 text-xs"></i>
                      <span className="text-foreground-500 text-xs" style={{ fontFamily: 'var(--font-body)' }}>{event.location}</span>
                    </div>
                    <p className="text-foreground-600 text-xs leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                      {event.desc}
                    </p>
                    {isFixture && (
                      <div className="mt-3 pt-3 border-t border-background-200 flex items-center gap-1 text-primary-500 text-xs font-medium" style={{ fontFamily: 'var(--font-label)' }}>
                        <span>상세 보기</span>
                        <i className="ri-arrow-right-line text-xs"></i>
                      </div>
                    )}
                  </div>
                </>
              );

              const cardClasses = `bg-background-50 border border-background-200 rounded-lg overflow-hidden hover:border-primary-300 hover:shadow-sm transition-all duration-300 cursor-pointer group ${
                grid.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`;

              if (isFixture) {
                return (
                  <Link
                    key={event.id}
                    to={`/events/${event.id}`}
                    className={cardClasses}
                    style={{ transitionDelay: grid.visible ? `${i * 0.08}s` : '0s' }}
                  >
                    {cardContent}
                  </Link>
                );
              }

              return (
                <div
                  key={event.id}
                  className={cardClasses}
                  style={{ transitionDelay: grid.visible ? `${i * 0.08}s` : '0s' }}
                >
                  {cardContent}
                </div>
              );
            })}
          </div>

          {!loading && filtered.length === 0 && (
            <div className="text-center py-20 text-foreground-400" style={{ fontFamily: 'var(--font-body)' }}>
              <i className="ri-calendar-todo-line text-5xl mb-4 block"></i>
              <p>해당 카테고리의 행사가 없습니다.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}