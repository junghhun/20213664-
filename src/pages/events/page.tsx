import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useEffect, useRef, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';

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

const events = [
  {
    id: 1,
    category: 'viewing',
    title: '2026 챔피언스리그 결승 단체 관람',
    date: '2026.05.31',
    location: '강남 CGV 스포츠바',
    desc: '챔피언스리그 결승전을 함께 관람하는 대규모 단체 관람 행사입니다.',
    status: '예정',
    image: 'https://readdy.ai/api/search-image?query=Sports%20bar%20Chelsea%20fans%20watching%20football%20match%20together%2C%20big%20screen%20TV%2C%20blue%20jerseys%2C%20excited%20crowd%2C%20warm%20bar%20lighting%2C%20cheerful%20atmosphere&width=600&height=400&seq=chelsea-event-viewing-01&orientation=landscape',
  },
  {
    id: 2,
    category: 'fixtures',
    title: '첼시 vs 리버풀',
    date: '2026.05.02 (토) 23:00',
    location: '스탬포드 브릿지 (홈)',
    desc: '프리미어리그 36라운드. 시즌 막판 순위 경쟁의 분수령이 될 빅매치. 홈에서 리버풀을 상대로 승점 3점을 노린다.',
    status: '예정',
    image: 'https://readdy.ai/api/search-image?query=Chelsea%20vs%20Liverpool%20Premier%20League%20football%20match%2C%20Stamford%20Bridge%20stadium%20atmosphere%2C%20blue%20jerseys%20vs%20red%20jerseys%2C%20intense%20competition%2C%20floodlights%20at%20night%2C%20dramatic%20sports%20photography&width=600&height=400&seq=chelsea-fixture-liverpool-may26&orientation=landscape',
  },
  {
    id: 4,
    category: 'viewing',
    title: '프리미어리그 더비 매치 관람',
    date: '2026.04.05',
    location: '이태원 스포츠 펍',
    desc: '런던 더비! 중요한 프리미어리그 경기를 함께 즐겨요.',
    status: '완료',
    image: 'https://readdy.ai/api/search-image?query=Chelsea%20fans%20cheering%20at%20sports%20pub%2C%20blue%20scarves%20waving%2C%20match%20on%20screen%2C%20vibrant%20atmosphere%2C%20Korean%20sports%20bar%20setting&width=600&height=400&seq=chelsea-event-viewing-02&orientation=landscape',
  },
  {
    id: 5,
    category: 'fixtures',
    title: '아스톤 빌라 vs 첼시',
    date: '2026.05.09 (토) 23:00',
    location: '빌라 파크 (원정)',
    desc: '프리미어리그 37라운드. 빌라 파크 원정 경기. 유럽 대항전 진출권이 걸린 중요한 맞대결이다.',
    status: '예정',
    image: 'https://readdy.ai/api/search-image?query=Aston%20Villa%20vs%20Chelsea%20away%20match%2C%20Villa%20Park%20stadium%2C%20blue%20Chelsea%20away%20kit%20in%20action%2C%20evening%20Premier%20League%20atmosphere%2C%20competitive%20football%20scene%2C%20dramatic%20lighting&width=600&height=400&seq=chelsea-fixture-villa-may26&orientation=landscape',
  },
  {
    id: 7,
    category: 'fixtures',
    title: '첼시 vs 뉴캐슬 유나이티드',
    date: '2026.05.17 (일) 00:00',
    location: '스탬포드 브릿지 (홈)',
    desc: '프리미어리그 38라운드 최종전. 시즌 마지막 홈 경기! 스탬포드 브릿지에서 팬들과 함께하는 피날레 매치.',
    status: '예정',
    image: 'https://readdy.ai/api/search-image?query=Chelsea%20vs%20Newcastle%20final%20day%20Premier%20League%2C%20Stamford%20Bridge%20full%20stadium%2C%20blue%20flags%20waving%2C%20emotional%20season%20finale%2C%20players%20celebrating%2C%20golden%20hour%20stadium%20photography&width=600&height=400&seq=chelsea-fixture-newcastle-may26&orientation=landscape',
  },
];

const statusColor: Record<string, string> = {
  '예정': 'bg-primary-100 text-primary-700',
  '모집중': 'bg-accent-100 text-accent-700',
  '완료': 'bg-background-200 text-foreground-500',
};

export default function EventsPage() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const header = useVisible();
  const grid = useVisible();

  const filtered = activeCategory === 'all'
    ? events
    : events.filter((e) => e.category === activeCategory);

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      {/* Hero */}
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

      {/* Events Content */}
      <section className="py-16 md:py-24 bg-background-50">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          {/* Header */}
          <div
            ref={header.ref}
            className={`mb-10 transition-all duration-700 ${header.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="w-10 h-0.5 bg-accent-500 mb-4"></div>
            <h2 className="text-3xl md:text-4xl text-foreground-950 mb-6" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.02em' }}>
              함께하는 <span className="text-accent-500">활동들</span>
            </h2>

            {/* Category Filter */}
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

          {/* Events Grid */}
          <div
            ref={grid.ref}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
          >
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
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColor[event.status]}`} style={{ fontFamily: 'var(--font-label)' }}>
                        {event.status}
                      </span>
                    </div>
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

          {filtered.length === 0 && (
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