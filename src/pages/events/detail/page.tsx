import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fixtureDetails, type FixtureDetail } from '@/mocks/fixtures';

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

function LineupField({ lineup, formation, isHome }: { lineup: FixtureDetail['homeLineup']; formation: string; isHome: boolean }) {
  const gk = lineup.filter((p) => p.position === 'GK');
  const def = lineup.filter((p) => ['RB', 'CB', 'LB'].includes(p.position));
  const mid = lineup.filter((p) => ['CDM', 'CM', 'CAM', 'RM', 'LM'].includes(p.position));
  const fwd = lineup.filter((p) => ['RW', 'LW', 'ST', 'CF'].includes(p.position));

  return (
    <div className="relative w-full max-w-md mx-auto">
      <div className="absolute inset-0 bg-background-100/50 rounded-lg"></div>
      <div className="relative flex flex-col items-center gap-5 py-8 px-4">
        {/* GK */}
        <div className="flex justify-center w-full">
          {gk.map((p) => (
            <div key={p.number} className="flex flex-col items-center gap-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold ${isHome ? 'bg-primary-500' : 'bg-secondary-500'}`}>
                {p.number}
              </div>
              <span className="text-foreground-700 text-[10px] font-medium whitespace-nowrap" style={{ fontFamily: 'var(--font-label)' }}>{p.name}</span>
            </div>
          ))}
        </div>

        {/* DEF */}
        <div className="flex justify-center gap-3 w-full">
          {def.map((p) => (
            <div key={p.number} className="flex flex-col items-center gap-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold ${isHome ? 'bg-primary-500' : 'bg-secondary-500'}`}>
                {p.number}
              </div>
              <span className="text-foreground-700 text-[10px] font-medium whitespace-nowrap" style={{ fontFamily: 'var(--font-label)' }}>{p.name}</span>
            </div>
          ))}
        </div>

        {/* MID */}
        <div className="flex justify-center gap-3 w-full">
          {mid.map((p) => (
            <div key={p.number} className="flex flex-col items-center gap-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold ${isHome ? 'bg-primary-500' : 'bg-secondary-500'}`}>
                {p.number}
              </div>
              <span className="text-foreground-700 text-[10px] font-medium whitespace-nowrap" style={{ fontFamily: 'var(--font-label)' }}>{p.name}</span>
            </div>
          ))}
        </div>

        {/* FWD */}
        <div className="flex justify-center gap-3 w-full">
          {fwd.map((p) => (
            <div key={p.number} className="flex flex-col items-center gap-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold ${isHome ? 'bg-primary-500' : 'bg-secondary-500'}`}>
                {p.number}
              </div>
              <span className="text-foreground-700 text-[10px] font-medium whitespace-nowrap" style={{ fontFamily: 'var(--font-label)' }}>{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function FixtureDetailPage() {
  const { id } = useParams<{ id: string }>();
  const fixture = fixtureDetails[Number(id)];
  const [activeTab, setActiveTab] = useState('preview');
  const content = useVisible();

  if (!fixture) {
    return (
      <div className="min-h-screen bg-background-50">
        <Navbar />
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
          <i className="ri-error-warning-line text-5xl text-foreground-300"></i>
          <p className="text-foreground-500" style={{ fontFamily: 'var(--font-body)' }}>경기 정보를 찾을 수 없습니다.</p>
          <Link to="/events" className="px-5 py-2 rounded-full bg-primary-500 text-white text-sm font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap" style={{ fontFamily: 'var(--font-label)' }}>
            행사 목록으로
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const tabs = [
    { id: 'preview', label: '프리뷰', icon: 'ri-article-line' },
    { id: 'lineups', label: '라인업', icon: 'ri-team-line' },
    { id: 'h2h', label: '맞대결', icon: 'ri-swap-line' },
    { id: 'info', label: '경기정보', icon: 'ri-information-line' },
  ];

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      {/* Hero */}
      <section className="relative h-80 md:h-[420px] overflow-hidden">
        <img
          src={fixture.image}
          alt={fixture.title}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <span className="text-accent-400 text-xs uppercase tracking-[0.3em] font-semibold mb-3" style={{ fontFamily: 'var(--font-label)' }}>
            {fixture.competition} · {fixture.round}
          </span>
          <h1 className="text-white text-4xl md:text-6xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.03em' }}>
            {fixture.homeTeam} <span className="text-accent-400 mx-2 md:mx-3">vs</span> {fixture.awayTeam}
          </h1>
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-4 text-white/80 text-sm" style={{ fontFamily: 'var(--font-body)' }}>
            <span className="flex items-center gap-1.5">
              <i className="ri-calendar-line"></i>
              {fixture.date} {fixture.time}
            </span>
            <span className="hidden sm:inline text-white/40">|</span>
            <span className="flex items-center gap-1.5">
              <i className="ri-map-pin-line"></i>
              {fixture.venue}
            </span>
          </div>
          <span className={`mt-4 text-xs font-semibold px-3 py-1 rounded-full bg-primary-500/20 text-primary-300 border border-primary-500/30`} style={{ fontFamily: 'var(--font-label)' }}>
            {fixture.status}
          </span>
        </div>
      </section>

      {/* Breadcrumb + Back */}
      <div className="max-w-5xl mx-auto px-6 md:px-12 pt-6">
        <Link
          to="/events"
          className="inline-flex items-center gap-1.5 text-sm text-foreground-500 hover:text-primary-500 transition-colors cursor-pointer"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          <i className="ri-arrow-left-line"></i>
          행사 목록으로 돌아가기
        </Link>
      </div>

      {/* Tab Navigation */}
      <div className="max-w-5xl mx-auto px-6 md:px-12 pt-8">
        <div className="flex gap-1 bg-background-100 rounded-full p-1 w-fit">
          {tabs.map((tab) => (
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
              <i className={`${tab.icon} text-sm`}></i>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <section className="py-10 md:py-14">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <div ref={content.ref} className={`transition-all duration-700 ${content.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            
            {/* PREVIEW TAB */}
            {activeTab === 'preview' && (
              <div className="space-y-10">
                <div className="bg-background-50 border border-background-200 rounded-lg p-6 md:p-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-accent-100 flex items-center justify-center">
                      <i className="ri-megaphone-line text-accent-600 text-sm"></i>
                    </div>
                    <h3 className="text-xl font-bold text-foreground-950" style={{ fontFamily: 'var(--font-heading)' }}>매치 프리뷰</h3>
                  </div>
                  <div className="text-foreground-700 text-sm leading-relaxed space-y-4" style={{ fontFamily: 'var(--font-body)' }}>
                    {fixture.preview.split('\n\n').map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                {/* Key Players */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-accent-100 flex items-center justify-center">
                      <i className="ri-star-line text-accent-600 text-sm"></i>
                    </div>
                    <h3 className="text-xl font-bold text-foreground-950" style={{ fontFamily: 'var(--font-heading)' }}>키 플레이어</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {fixture.keyPlayers.map((player) => (
                      <div key={player.name} className="flex gap-4 bg-background-50 border border-background-200 rounded-lg p-5">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0 ${player.team === '첼시' ? 'bg-primary-500' : 'bg-secondary-500'}`}>
                          {player.name.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-foreground-900 font-bold text-sm" style={{ fontFamily: 'var(--font-body)' }}>{player.name}</span>
                            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${player.team === '첼시' ? 'bg-primary-100 text-primary-700' : 'bg-secondary-100 text-secondary-700'}`} style={{ fontFamily: 'var(--font-label)' }}>
                              {player.team}
                            </span>
                          </div>
                          <div className="text-foreground-400 text-xs mb-1.5" style={{ fontFamily: 'var(--font-label)' }}>{player.role}</div>
                          <p className="text-foreground-600 text-xs leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>{player.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* LINEUPS TAB */}
            {activeTab === 'lineups' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Home Lineup */}
                  <div className="bg-background-50 border border-background-200 rounded-lg p-5 md:p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-full bg-primary-500 flex items-center justify-center">
                        <i className="ri-shield-fill text-white text-sm"></i>
                      </div>
                      <div>
                        <h4 className="text-foreground-950 font-bold text-base" style={{ fontFamily: 'var(--font-body)' }}>{fixture.homeTeam}</h4>
                        <span className="text-foreground-400 text-xs" style={{ fontFamily: 'var(--font-label)' }}>예상 포메이션: {fixture.homeFormation}</span>
                      </div>
                    </div>
                    <LineupField lineup={fixture.homeLineup} formation={fixture.homeFormation} isHome={true} />
                  </div>

                  {/* Away Lineup */}
                  <div className="bg-background-50 border border-background-200 rounded-lg p-5 md:p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-full bg-secondary-500 flex items-center justify-center">
                        <i className="ri-shield-fill text-white text-sm"></i>
                      </div>
                      <div>
                        <h4 className="text-foreground-950 font-bold text-base" style={{ fontFamily: 'var(--font-body)' }}>{fixture.awayTeam}</h4>
                        <span className="text-foreground-400 text-xs" style={{ fontFamily: 'var(--font-label)' }}>예상 포메이션: {fixture.awayFormation}</span>
                      </div>
                    </div>
                    <LineupField lineup={fixture.awayLineup} formation={fixture.awayFormation} isHome={false} />
                  </div>
                </div>
              </div>
            )}

            {/* H2H TAB */}
            {activeTab === 'h2h' && (
              <div className="bg-background-50 border border-background-200 rounded-lg overflow-hidden">
                <div className="flex items-center gap-3 p-6 md:p-8 border-b border-background-200">
                  <div className="w-8 h-8 rounded-full bg-accent-100 flex items-center justify-center">
                    <i className="ri-swap-line text-accent-600 text-sm"></i>
                  </div>
                  <h3 className="text-xl font-bold text-foreground-950" style={{ fontFamily: 'var(--font-heading)' }}>최근 맞대결 전적</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-background-200">
                        <th className="text-left py-3 px-6 text-foreground-400 text-xs font-semibold uppercase tracking-wider" style={{ fontFamily: 'var(--font-label)' }}>날짜</th>
                        <th className="text-left py-3 px-6 text-foreground-400 text-xs font-semibold uppercase tracking-wider" style={{ fontFamily: 'var(--font-label)' }}>대회</th>
                        <th className="text-center py-3 px-6 text-foreground-400 text-xs font-semibold uppercase tracking-wider" style={{ fontFamily: 'var(--font-label)' }}>홈</th>
                        <th className="text-center py-3 px-6 text-foreground-400 text-xs font-semibold uppercase tracking-wider" style={{ fontFamily: 'var(--font-label)' }}>스코어</th>
                        <th className="text-center py-3 px-6 text-foreground-400 text-xs font-semibold uppercase tracking-wider" style={{ fontFamily: 'var(--font-label)' }}>원정</th>
                        <th className="text-center py-3 px-6 text-foreground-400 text-xs font-semibold uppercase tracking-wider" style={{ fontFamily: 'var(--font-label)' }}>결과</th>
                      </tr>
                    </thead>
                    <tbody>
                      {fixture.headToHead.map((h2h, i) => {
                        const [homeScore, awayScore] = h2h.score.split(' - ').map(Number);
                        const chelseaIsHome = h2h.home === '첼시';
                        const chelseaScore = chelseaIsHome ? homeScore : awayScore;
                        const opponentScore = chelseaIsHome ? awayScore : homeScore;
                        const isWin = chelseaScore > opponentScore;
                        const isDraw = chelseaScore === opponentScore;

                        return (
                          <tr key={i} className="border-b border-background-100 hover:bg-background-50 transition-colors">
                            <td className="py-3.5 px-6 text-foreground-600 text-xs whitespace-nowrap" style={{ fontFamily: 'var(--font-label)' }}>{h2h.date}</td>
                            <td className="py-3.5 px-6 text-foreground-600 text-xs whitespace-nowrap" style={{ fontFamily: 'var(--font-body)' }}>{h2h.competition}</td>
                            <td className="py-3.5 px-6 text-center text-foreground-800 text-xs font-medium whitespace-nowrap" style={{ fontFamily: 'var(--font-body)' }}>{h2h.home}</td>
                            <td className="py-3.5 px-6 text-center">
                              <span className="text-foreground-900 font-bold text-sm" style={{ fontFamily: 'var(--font-heading)' }}>{h2h.score}</span>
                            </td>
                            <td className="py-3.5 px-6 text-center text-foreground-800 text-xs font-medium whitespace-nowrap" style={{ fontFamily: 'var(--font-body)' }}>{h2h.away}</td>
                            <td className="py-3.5 px-6 text-center">
                              <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${isWin ? 'bg-primary-100 text-primary-600' : isDraw ? 'bg-background-200 text-foreground-500' : 'bg-secondary-100 text-secondary-600'}`}>
                                {isWin ? '승' : isDraw ? '무' : '패'}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* INFO TAB */}
            {activeTab === 'info' && (
              <div className="bg-background-50 border border-background-200 rounded-lg">
                <div className="flex items-center gap-3 p-6 md:p-8 border-b border-background-200">
                  <div className="w-8 h-8 rounded-full bg-accent-100 flex items-center justify-center">
                    <i className="ri-information-line text-accent-600 text-sm"></i>
                  </div>
                  <h3 className="text-xl font-bold text-foreground-950" style={{ fontFamily: 'var(--font-heading)' }}>경기 정보</h3>
                </div>
                <div className="p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {fixture.matchInfo.map((info) => (
                    <div key={info.label} className="flex flex-col gap-1">
                      <span className="text-foreground-400 text-xs uppercase tracking-wider" style={{ fontFamily: 'var(--font-label)' }}>{info.label}</span>
                      <span className="text-foreground-900 text-sm font-medium" style={{ fontFamily: 'var(--font-body)' }}>{info.value}</span>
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