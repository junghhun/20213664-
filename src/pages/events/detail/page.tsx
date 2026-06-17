import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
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
  last_updated: string;
}

function getKorTeamName(name: string): string {
  const map: Record<string, string> = {
    'Chelsea FC': '첼시', 'Arsenal FC': '아스널',
    'Tottenham Hotspur FC': '토트넘', 'Manchester City FC': '맨시티',
    'Manchester United FC': '맨유', 'Liverpool FC': '리버풀',
    'Newcastle United FC': '뉴캐슬', 'Aston Villa FC': '아스톤 빌라',
    'Brighton & Hove Albion FC': '브라이튼', 'West Ham United FC': '웨스트햄',
    'Crystal Palace FC': '크리스탈 팰리스', 'Everton FC': '에버튼',
    'Fulham FC': '풀럼', 'Wolverhampton Wanderers FC': '울버햄튼',
    'Nottingham Forest FC': '노팅엄 포레스트', 'Brentford FC': '브렌트포드',
    'AFC Bournemouth': '본머스', 'Southampton FC': '사우샘프턴',
    'Leicester City FC': '레스터 시티', 'Leeds United FC': '리즈 유나이티드',
    'Ipswich Town FC': '입스위치 타운',
  };
  return map[name] || name;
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

function formatDateKST(utcDate: string): { date: string; time: string } {
  const d = new Date(utcDate);
  const kst = new Date(d.getTime() + 9 * 60 * 60 * 1000);
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  const y = kst.getFullYear();
  const m = String(kst.getMonth() + 1).padStart(2, '0');
  const day = String(kst.getDate()).padStart(2, '0');
  const dow = days[kst.getDay()];
  const hh = String(kst.getHours()).padStart(2, '0');
  const mm = String(kst.getMinutes()).padStart(2, '0');
  return {
    date: `${y}.${m}.${day} (${dow})`,
    time: `${hh}:${mm} KST`,
  };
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

function generatePreview(fixture: FixtureData): string {
  const isChelseaHome = fixture.home_team_id === 61;
  const chelseaName = isChelseaHome ? getKorTeamName(fixture.home_team_name) : getKorTeamName(fixture.away_team_name);
  const opponentName = isChelseaHome ? getKorTeamName(fixture.away_team_name) : getKorTeamName(fixture.home_team_name);
  const homeAway = isChelseaHome ? '홈' : '원정';
  const venueShort = fixture.venue?.split(',')[0] || fixture.venue || '경기장';

  const templates = [
    `${chelseaName}가 ${homeAway} ${venueShort}에서 ${opponentName}를 맞이하는 프리미어리그 ${fixture.matchday}라운드 경기다. 양 팀 모두 승점 3점이 절실한 중요한 맞대결이다.\n\n${chelseaName}는 최근 경기에서 좋은 흐름을 보여주고 있으며, ${homeAway}에서의 강력한 퍼포먼스로 승리를 노리고 있다. 팬들의 열정적인 응원이 선수들에게 큰 힘이 될 전망이다.\n\n${opponentName} 역시 만만치 않은 상대다. 이번 시즌 리그에서 꾸준한 경기력을 선보이며 경쟁력을 입증하고 있다. 양 팀의 스타일이 확연히 다른 만큼, 전술적 대결이 승부를 가를 핵심이 될 것이다.\n\n팬들의 뜨거운 관심이 집중되는 이 경기는 ${chelseaName} 시즌 판도를 가를 중요한 분수령이 될 전망이다.`,
    `${chelseaName}와 ${opponentName}의 프리미어리그 맞대결이 ${venueShort}에서 펼쳐진다. ${fixture.matchday}라운드를 맞아 양 팀의 순위 경쟁이 더욱 치열해진 가운데, 이번 경기 결과가 시즌 막판 판도에 큰 영향을 미칠 전망이다.\n\n${chelseaName}는 ${homeAway}에서 특유의 공격적인 플레이 스타일로 ${opponentName}를 상대할 것으로 보인다. 미드필드에서의 주도권 싸움이 경기의 향방을 결정할 핵심 포인트다.\n\n${opponentName}는 최근 상승세를 타고 있어 쉽지 않은 경기가 예상된다. 특히 세트피스 상황에서의 집중력이 승부를 가를 중요한 변수가 될 것이다.`,
    `프리미어리그 ${fixture.matchday}라운드, ${chelseaName}가 ${homeAway}에서 ${opponentName}와 맞붙는다. ${fixture.stage !== 'REGULAR_SEASON' ? '이번 경기는 특별한 의미를 지닌다. ' : ''}양 팀 팬들의 기대가 한껏 높아진 이번 맞대결은 승점 이상의 가치를 지닌 빅매치다.\n\n${chelseaName}는 ${homeAway}에서의 탄탄한 경기력을 바탕으로 승리를 노린다. 공격진의 날카로운 움직임과 수비진의 안정감이 조화를 이룬다면 충분히 승산이 있는 경기다. 경기 초반 주도권을 잡는 팀이 유리한 흐름을 가져갈 것으로 보인다.\n\n${opponentName}도 물러설 수 없는 경기다. 치열한 순위 경쟁 속에서 승점 획득이 절실한 상황이며, 적극적인 압박과 빠른 역습으로 ${chelseaName}를 위협할 전망이다.`,
  ];

  return templates[fixture.matchday % templates.length];
}

const detailImages = [
  'https://readdy.ai/api/search-image?query=Chelsea%20FC%20Premier%20League%20home%20match%20Stamford%20Bridge%2C%20blue%20jerseys%2C%20packed%20stadium%2C%20floodlights%20at%20night%2C%20dramatic%20atmosphere%2C%20wide%20angle%20professional%20sports%20photography&width=1800&height=600&seq=chelsea-detail-hero-01&orientation=landscape',
  'https://readdy.ai/api/search-image?query=Chelsea%20FC%20away%20Premier%20League%20match%2C%20blue%20away%20kit%2C%20opponent%20stadium%2C%20intense%20football%20action%2C%20evening%20floodlights%2C%20professional%20sports%20photography%2C%20wide%20dramatic%20angle&width=1800&height=600&seq=chelsea-detail-hero-02&orientation=landscape',
  'https://readdy.ai/api/search-image?query=Premier%20League%20Chelsea%20FC%20stadium%20panorama%2C%20blue%20flags%20and%20banners%20waving%2C%20full%20crowd%2C%20golden%20hour%20lighting%2C%20epic%20atmosphere%2C%20professional%20soccer%20venue%20photography&width=1800&height=600&seq=chelsea-detail-hero-03&orientation=landscape',
];

export default function FixtureDetailPage() {
  const { id } = useParams<{ id: string }>();
  const matchId = Number(id);
  const [fixture, setFixture] = useState<FixtureData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('preview');

  useEffect(() => {
    async function fetchFixture() {
      if (!matchId) {
        setError('유효하지 않은 경기 ID입니다.');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const { data, error: dbError } = await supabase
          .from('fixtures_cache')
          .select('*')
          .eq('match_id', matchId)
          .maybeSingle();

        if (dbError) throw dbError;

        if (data) {
          setFixture(data as FixtureData);
        } else {
          // Try refreshing fixtures
          const { error: fnError } = await supabase.functions.invoke('fetch-chelsea-fixtures', {
            body: { refresh: true },
          });

          if (!fnError) {
            const { data: refreshed } = await supabase
              .from('fixtures_cache')
              .select('*')
              .eq('match_id', matchId)
              .maybeSingle();

            if (refreshed) {
              setFixture(refreshed as FixtureData);
            } else {
              setError('해당 경기 정보를 찾을 수 없습니다.');
            }
          } else {
            setError('해당 경기 정보를 찾을 수 없습니다.');
          }
        }
      } catch (err: any) {
        console.error('Fetch fixture error:', err);
        setError(err.message || '경기 정보를 불러오는데 실패했습니다.');
      } finally {
        setLoading(false);
      }
    }

    fetchFixture();
  }, [matchId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background-50">
        <Navbar />
        <div className="pt-20 flex flex-col items-center justify-center min-h-[60vh] gap-4">
          <div className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-foreground-500 text-lg" style={{ fontFamily: 'var(--font-body)' }}>경기 정보를 불러오는 중...</p>
          <p className="text-foreground-400 text-xs">matchId: {String(matchId)}</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !fixture) {
    return (
      <div className="min-h-screen bg-background-50">
        <Navbar />
        <div className="pt-20 flex flex-col items-center justify-center min-h-[60vh] gap-4">
          <i className="ri-error-warning-line text-5xl text-foreground-300"></i>
          <p className="text-foreground-500 text-lg" style={{ fontFamily: 'var(--font-body)' }}>{error || '경기 정보를 찾을 수 없습니다.'}</p>
          <Link
            to="/events"
            className="px-5 py-2 rounded-full bg-primary-500 text-white text-sm font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
            style={{ fontFamily: 'var(--font-label)' }}
          >
            행사 목록으로
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const isChelseaHome = fixture.home_team_id === 61;
  const homeKor = getKorTeamName(fixture.home_team_name);
  const awayKor = getKorTeamName(fixture.away_team_name);
  const kst = formatDateKST(fixture.utc_date);
  const location = generateLocation(fixture.home_team_name, isChelseaHome);
  const statusLabel = getStatusLabel(fixture.status);
  const preview = generatePreview(fixture);
  const heroImage = detailImages[matchId % detailImages.length];

  const isFinished = fixture.status === 'FINISHED';
  const isLive = fixture.status === 'IN_PLAY' || fixture.status === 'PAUSED';

  const tabs = [
    { id: 'preview', label: '프리뷰', icon: 'ri-article-line' },
    { id: 'result', label: '경기 결과', icon: 'ri-trophy-line' },
    { id: 'info', label: '경기 정보', icon: 'ri-information-line' },
  ];

  const filteredTabs = isFinished || isLive ? tabs : tabs.filter((t) => t.id !== 'result');

  const matchInfo = [
    { label: '대회', value: fixture.competition_name },
    { label: '라운드', value: `${fixture.matchday}R${fixture.stage !== 'REGULAR_SEASON' ? ` · ${fixture.stage}` : ''}` },
    { label: '경기장', value: fixture.venue || '정보 없음' },
    { label: '일자', value: `${kst.date} ${kst.time}` },
    { label: '경기 상태', value: statusLabel },
  ];

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      <section className="relative h-80 md:h-[420px] overflow-hidden">
        <img
          src={heroImage}
          alt={`${homeKor} vs ${awayKor}`}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <span className="text-accent-400 text-xs uppercase tracking-[0.3em] font-semibold mb-3" style={{ fontFamily: 'var(--font-label)' }}>
            {fixture.competition_name} · {fixture.matchday}라운드
          </span>
          <h1 className="text-white text-4xl md:text-6xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.03em' }}>
            {homeKor} <span className="text-accent-400 mx-2 md:mx-3">vs</span> {awayKor}
          </h1>

          {isFinished && fixture.home_score !== null && (
            <div className="flex items-center gap-3 md:gap-5 mb-4">
              <span className="text-white text-3xl md:text-5xl font-black" style={{ fontFamily: 'var(--font-heading)' }}>{fixture.home_score}</span>
              <span className="text-white/40 text-lg md:text-2xl font-light">-</span>
              <span className="text-white text-3xl md:text-5xl font-black" style={{ fontFamily: 'var(--font-heading)' }}>{fixture.away_score}</span>
            </div>
          )}

          {isLive && (
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-accent-500 animate-pulse"></span>
              <span className="text-accent-400 text-sm font-bold" style={{ fontFamily: 'var(--font-label)' }}>LIVE</span>
              {fixture.home_score !== null && (
                <span className="text-white text-2xl md:text-3xl font-black ml-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  {fixture.home_score} - {fixture.away_score}
                </span>
              )}
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-4 text-white/80 text-sm" style={{ fontFamily: 'var(--font-body)' }}>
            <span className="flex items-center gap-1.5"><i className="ri-calendar-line"></i>{kst.date} {kst.time}</span>
            <span className="hidden sm:inline text-white/40">|</span>
            <span className="flex items-center gap-1.5"><i className="ri-map-pin-line"></i>{location}</span>
          </div>
          <span className={`mt-4 text-xs font-semibold px-3 py-1 rounded-full border ${
            isFinished
              ? 'bg-background-200/30 text-white border-white/20'
              : isLive
              ? 'bg-accent-500/30 text-accent-300 border-accent-500/40'
              : 'bg-primary-500/20 text-primary-300 border-primary-500/30'
          }`} style={{ fontFamily: 'var(--font-label)' }}>
            {statusLabel}
          </span>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 md:px-12 pt-6">
        <Link
          to="/events"
          className="inline-flex items-center gap-1.5 text-sm text-foreground-500 hover:text-primary-500 transition-colors cursor-pointer"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          <i className="ri-arrow-left-line"></i>행사 목록으로 돌아가기
        </Link>
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 pt-8">
        <div className="flex gap-1 bg-background-100 rounded-full p-1 w-fit">
          {filteredTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-white text-foreground-950 shadow-sm'
                  : 'text-foreground-500 hover:text-foreground-700'
              }`}
              style={{ fontFamily: 'var(--font-label)' }}
            >
              <i className={`${tab.icon} text-sm`}></i>{tab.label}
            </button>
          ))}
        </div>
      </div>

      <section className="py-10 md:py-14">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <div>
            {activeTab === 'preview' && (
              <div className="space-y-10">
                <div className="bg-background-50 border border-background-200 rounded-lg p-6 md:p-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-accent-100 flex items-center justify-center">
                      <i className="ri-megaphone-line text-accent-600 text-sm"></i>
                    </div>
                    <h3 className="text-xl font-bold text-foreground-950" style={{ fontFamily: 'var(--font-heading)' }}>
                      매치 프리뷰
                    </h3>
                  </div>
                  <div className="text-foreground-700 text-sm leading-relaxed space-y-4" style={{ fontFamily: 'var(--font-body)' }}>
                    {preview.split('\n\n').map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                <div className="bg-background-50 border border-background-200 rounded-lg p-6 md:p-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-accent-100 flex items-center justify-center">
                      <i className="ri-lightbulb-line text-accent-600 text-sm"></i>
                    </div>
                    <h3 className="text-xl font-bold text-foreground-950" style={{ fontFamily: 'var(--font-heading)' }}>
                      관전 포인트
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex gap-3 p-4 bg-background-100 rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center shrink-0">
                        <i className="ri-football-line text-primary-500 text-lg"></i>
                      </div>
                      <div>
                        <h4 className="text-foreground-900 font-bold text-sm mb-1" style={{ fontFamily: 'var(--font-body)' }}>
                          미드필드 주도권
                        </h4>
                        <p className="text-foreground-600 text-xs leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                          중원에서의 볼 점유율과 전환 속도가 승부를 가를 핵심 요소다. 양 팀 모두 강력한 미드필드진을 보유하고 있어 치열한 경합이 예상된다.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3 p-4 bg-background-100 rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-accent-100 flex items-center justify-center shrink-0">
                        <i className="ri-shield-line text-accent-500 text-lg"></i>
                      </div>
                      <div>
                        <h4 className="text-foreground-900 font-bold text-sm mb-1" style={{ fontFamily: 'var(--font-body)' }}>
                          세트피스 대비
                        </h4>
                        <p className="text-foreground-600 text-xs leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                          세트피스 상황은 경기 흐름을 바꿀 중요한 변수다. 코너킥과 프리킥 상황에서의 집중력이 승부를 좌우할 수 있다.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3 p-4 bg-background-100 rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-secondary-100 flex items-center justify-center shrink-0">
                        <i className="ri-user-star-line text-secondary-500 text-lg"></i>
                      </div>
                      <div>
                        <h4 className="text-foreground-900 font-bold text-sm mb-1" style={{ fontFamily: 'var(--font-body)' }}>
                          에이스 대결
                        </h4>
                        <p className="text-foreground-600 text-xs leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                          양 팀 에이스의 개인 기량이 경기 결과를 결정지을 수 있다. 결정적인 순간에 한 방을 터뜨릴 수 있는 선수에 주목하자.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3 p-4 bg-background-100 rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center shrink-0">
                        <i className="ri-mental-health-line text-primary-500 text-lg"></i>
                      </div>
                      <div>
                        <h4 className="text-foreground-900 font-bold text-sm mb-1" style={{ fontFamily: 'var(--font-body)' }}>
                          멘탈 싸움
                        </h4>
                        <p className="text-foreground-600 text-xs leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                          빅매치에서 멘탈은 생각보다 큰 변수다. 경기 막판까지 집중력을 유지하는 팀이 웃을 가능성이 높다.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'result' && (
              <div className="space-y-8">
                <div className="bg-background-50 border border-background-200 rounded-lg p-6 md:p-10 text-center">
                  {isFinished && fixture.home_score !== null ? (
                    <>
                      <div className="text-foreground-400 text-xs uppercase tracking-wider mb-4" style={{ fontFamily: 'var(--font-label)' }}>
                        최종 스코어
                      </div>
                      <div className="flex items-center justify-center gap-4 md:gap-8">
                        <div className="flex flex-col items-center gap-2">
                          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary-100 flex items-center justify-center">
                            <span className="text-primary-600 text-xl md:text-2xl font-black" style={{ fontFamily: 'var(--font-heading)' }}>
                              {fixture.home_team_tla}
                            </span>
                          </div>
                          <span className="text-foreground-800 text-sm font-medium" style={{ fontFamily: 'var(--font-body)' }}>{homeKor}</span>
                        </div>
                        <div className="flex flex-col items-center">
                          <span className="text-5xl md:text-7xl font-black text-foreground-950" style={{ fontFamily: 'var(--font-heading)' }}>
                            {fixture.home_score} - {fixture.away_score}
                          </span>
                          <span className={`text-xs font-semibold mt-1 px-2 py-0.5 rounded-full ${
                            fixture.winner === 'HOME_TEAM'
                              ? 'bg-primary-100 text-primary-700'
                              : fixture.winner === 'AWAY_TEAM'
                              ? 'bg-secondary-100 text-secondary-700'
                              : 'bg-background-200 text-foreground-500'
                          }`} style={{ fontFamily: 'var(--font-label)' }}>
                            {fixture.winner === 'HOME_TEAM' ? `${homeKor} 승리` : fixture.winner === 'AWAY_TEAM' ? `${awayKor} 승리` : '무승부'}
                          </span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-secondary-100 flex items-center justify-center">
                            <span className="text-secondary-600 text-xl md:text-2xl font-black" style={{ fontFamily: 'var(--font-heading)' }}>
                              {fixture.away_team_tla}
                            </span>
                          </div>
                          <span className="text-foreground-800 text-sm font-medium" style={{ fontFamily: 'var(--font-body)' }}>{awayKor}</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-10">
                      <i className="ri-time-line text-4xl text-foreground-300 block mb-3"></i>
                      <p className="text-foreground-500" style={{ fontFamily: 'var(--font-body)' }}>
                        아직 경기 결과가 없습니다. 경기 종료 후 확인해주세요.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'info' && (
              <div className="bg-background-50 border border-background-200 rounded-lg">
                <div className="flex items-center gap-3 p-6 md:p-8 border-b border-background-200">
                  <div className="w-8 h-8 rounded-full bg-accent-100 flex items-center justify-center">
                    <i className="ri-information-line text-accent-600 text-sm"></i>
                  </div>
                  <h3 className="text-xl font-bold text-foreground-950" style={{ fontFamily: 'var(--font-heading)' }}>
                    경기 정보
                  </h3>
                </div>
                <div className="p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {matchInfo.map((info) => (
                    <div key={info.label} className="flex flex-col gap-1">
                      <span className="text-foreground-400 text-xs uppercase tracking-wider" style={{ fontFamily: 'var(--font-label)' }}>
                        {info.label}
                      </span>
                      <span className="text-foreground-900 text-sm font-medium" style={{ fontFamily: 'var(--font-body)' }}>
                        {info.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}