import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const activities = [
  {
    icon: 'ri-tv-2-line',
    name: '단체 관람',
    nameEn: 'Group Viewing',
    desc: '경기마다 팬들이 한 자리에 모여 함께 응원하는 단체 관람 행사',
    href: '/events?category=viewing',
  },
  {
    icon: 'ri-calendar-line',
    name: '경기 일정',
    nameEn: 'Fixtures',
    desc: '첼시 프리미어리그 경기 일정을 한눈에 확인하세요',
    href: '/events?category=fixtures',
  },
  {
    icon: 'ri-chat-smile-2-line',
    name: '커뮤니티',
    nameEn: 'Community',
    desc: '첼시 팬들과 자유롭게 소통하는 게시판 스타일의 공간',
    href: '/community',
  },
];

export default function ActivitiesSection() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="activities" ref={sectionRef} className="py-20 md:py-28 bg-background-50">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div
          className={`flex flex-col md:flex-row md:items-end md:justify-between mb-10 md:mb-16 gap-4 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div>
            <div className="w-10 h-0.5 bg-accent-500 mb-4"></div>
            <h2
              className="text-4xl md:text-5xl text-foreground-950"
              style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.02em' }}
            >
              함께하는{' '}
              <span className="text-accent-500">활동들</span>.
            </h2>
          </div>
          <p className="text-foreground-600 text-sm md:text-base max-w-xs md:max-w-sm leading-relaxed text-right" style={{ fontFamily: 'var(--font-body)' }}>
            첼시 경기 단체 관람부터 경기 일정, 커뮤니티까지{' '}
            <strong className="text-foreground-800">다양한 이벤트를 정기적으로 운영</strong>합니다.
          </p>
        </div>

        <div className="w-full h-px bg-background-200 mb-10 md:mb-14"></div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {/* Instagram Stat Card */}
          <a
            href="https://instagram.com/chelseafckorea"
            target="_blank"
            rel="noopener noreferrer"
            className={`bg-accent-500 rounded-lg p-6 cursor-pointer group hover:bg-accent-600 transition-all duration-300 flex flex-col justify-between min-h-[200px] ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: visible ? '0.1s' : '0s' }}
          >
            <div className="flex items-start justify-between">
              <div className="w-9 h-9 flex items-center justify-center">
                <i className="ri-instagram-line text-white/80 text-2xl"></i>
              </div>
              <div className="w-7 h-7 flex items-center justify-center group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200">
                <i className="ri-arrow-right-up-line text-white text-lg"></i>
              </div>
            </div>
            <div>
              <div
                className="text-white text-4xl md:text-5xl font-black leading-none mb-1"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                21K+
              </div>
              <div className="text-white/80 text-xs font-semibold mb-1" style={{ fontFamily: 'var(--font-label)' }}>
                인스타그램 팔로워
              </div>
              <div className="text-white/60 text-xs" style={{ fontFamily: 'var(--font-label)' }}>
                @chelseafckorea
              </div>
            </div>
          </a>

          {/* Activity Cards */}
          {activities.map((act, i) => (
            <Link
              key={act.name}
              to={act.href}
              className={`bg-background-50 border border-background-200 rounded-lg p-6 cursor-pointer group hover:border-primary-400 hover:shadow-sm transition-all duration-300 flex flex-col justify-between min-h-[200px] ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: visible ? `${(i + 2) * 0.1}s` : '0s' }}
            >
              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary-100 group-hover:bg-primary-500 transition-colors duration-300">
                <i className={`${act.icon} text-primary-600 group-hover:text-white text-xl transition-colors duration-300`}></i>
              </div>
              <div>
                <div
                  className="text-foreground-950 text-xl font-bold mb-0.5"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {act.name}
                </div>
                <div
                  className="text-foreground-400 text-xs uppercase tracking-widest mb-2"
                  style={{ fontFamily: 'var(--font-label)' }}
                >
                  {act.nameEn}
                </div>
                <p className="text-foreground-600 text-xs leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                  {act.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Additional info row */}
        <div
          className={`mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-background-200 pt-12 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: visible ? '0.6s' : '0s' }}
        >
          {[
            { num: '2017', label: '클럽 설립', sub: 'Since' },
            { num: '7+', label: '연간 행사', sub: 'Annual Events' },
            { num: '1K+', label: '공식 회원', sub: 'Members' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-xs text-foreground-400 uppercase tracking-widest mb-1" style={{ fontFamily: 'var(--font-label)' }}>
                {stat.sub}
              </div>
              <div
                className="text-4xl md:text-5xl font-black text-foreground-900 leading-none mb-1"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {stat.num}
              </div>
              <div className="text-foreground-600 text-sm" style={{ fontFamily: 'var(--font-body)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}