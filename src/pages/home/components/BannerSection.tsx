import { useEffect, useRef, useState } from 'react';

export default function BannerSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative py-0 overflow-hidden">
      <div className="relative h-72 md:h-80">
        <img
          src="https://readdy.ai/api/search-image?query=Chelsea%20FC%20fans%20celebrating%20in%20blue%20jerseys%2C%20stadium%20crowd%20in%20euphoria%2C%20scarves%20raised%2C%20vibrant%20blue%20and%20gold%20colors%2C%20wide%20angle%20shot%2C%20dramatic%20lighting%2C%20professional%20sports%20photography%2C%20joyful%20atmosphere&width=1800&height=500&seq=chelsea-banner-fans-2026&orientation=landscape"
          alt="Chelsea FC Korea 팬들"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/85 via-primary-800/70 to-primary-900/50"></div>

        <div
          className={`absolute inset-0 flex flex-col items-center justify-center text-center px-6 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p
            className="text-accent-400 text-xs uppercase tracking-[0.3em] font-semibold mb-3"
            style={{ fontFamily: 'var(--font-label)' }}
          >
            Chelsea FC Official Supporters Club South Korea
          </p>
          <h3
            className="text-white text-3xl md:text-5xl mb-4"
            style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.03em' }}
          >
            우리는 <span className="text-accent-400">함께</span> 응원합니다.
          </h3>
          <p
            className="text-white/75 text-sm md:text-base max-w-lg leading-relaxed"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            구단 공식 서포터즈 클럽으로써 국내 팬 여러분과 항상 함께합니다.
          </p>
          <a
            href="https://cafe.naver.com/cfckor"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white px-6 py-2.5 text-sm font-semibold rounded-full transition-all duration-200 cursor-pointer whitespace-nowrap"
            style={{ fontFamily: 'var(--font-label)' }}
          >
            클럽 가입하기
            <i className="ri-arrow-right-line"></i>
          </a>
        </div>
      </div>
    </section>
  );
}