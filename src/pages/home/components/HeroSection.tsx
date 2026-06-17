import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative w-full h-[600px] md:h-[700px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://www.shutterstock.com/image-vector/chelsea-kingdom-typography-graphic-design-600nw-2695989131.jpg"
          alt="Chelsea FC Korea Hero"
          className="w-full h-full object-cover object-top"
        />
        {/* Dark overlay for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end h-full pb-16 px-6 md:px-16 w-full">
        <div>
          <div
            className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <p
              className="text-accent-500 text-sm md:text-base font-semibold tracking-[0.2em] uppercase mb-3"
              style={{ fontFamily: 'var(--font-label)' }}
            >
              Welcome to
            </p>
          </div>

          <div
            className={`transition-all duration-700 delay-100 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <h1
              className="text-white text-6xl md:text-8xl lg:text-9xl leading-none mb-2"
              style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.02em' }}
            >
              CHELSEA{' '}
              <span
                className="text-accent-500"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                KOREA
              </span>
              <span className="text-accent-400">.</span>
            </h1>
          </div>

          <div
            className={`transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <p
              className="text-white/90 text-lg md:text-2xl font-medium mt-2"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              첼시FC{' '}
              <span className="text-accent-400 font-bold">대한민국</span>{' '}
              공식 서포터즈 클럽
            </p>
          </div>

          <div
            className={`flex items-center gap-4 mt-8 transition-all duration-700 delay-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <a
              href="#activities"
              className="inline-flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white px-6 py-3 text-sm font-semibold rounded-md transition-all duration-200 cursor-pointer whitespace-nowrap"
              style={{ fontFamily: 'var(--font-label)' }}
            >
              활동 보기
              <i className="ri-arrow-down-line"></i>
            </a>
            <a
              href="https://instagram.com/chelseafckorea"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/40 text-white hover:border-accent-400 hover:text-accent-400 px-6 py-3 text-sm font-semibold rounded-md transition-all duration-200 cursor-pointer whitespace-nowrap"
              style={{ fontFamily: 'var(--font-label)' }}
            >
              <i className="ri-instagram-line"></i>
              인스타그램 팔로우
            </a>
          </div>
        </div>
      </div>

      {/* Decorative bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background-50 to-transparent"></div>
    </section>
  );
}