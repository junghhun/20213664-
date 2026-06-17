import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useEffect, useRef, useState } from 'react';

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

const timeline = [
  { year: '2017', title: '클럽 창립', desc: '첼시FC 대한민국 공식 서포터즈 클럽이 공식 설립되었습니다. 소수의 열정적인 팬들이 모여 역사를 시작했습니다.' },
  { year: '2018', title: '첫 단체 관람', desc: '서울에서 첫 공식 단체 관람 행사를 개최하며, 팬들과의 소통을 본격적으로 시작했습니다.' },
  { year: '2019', title: '풋살 대회 시작', desc: '첫 번째 공식 풋살 토너먼트를 개최하며 팬들의 스포츠 참여를 독려했습니다.' },
  { year: '2021', title: '인스타그램 10K 돌파', desc: '팬덤 성장을 반영하여 공식 인스타그램 팔로워 10,000명을 돌파했습니다.' },
  { year: '2023', title: '전시회 개최', desc: '첼시FC의 역사와 트로피를 기념하는 첫 공식 전시회를 개최했습니다.' },
  { year: '2026', title: '21K+ 팬 커뮤니티', desc: '인스타그램 21,000명 이상의 팔로워와 함께 국내 최대 첼시FC 커뮤니티로 성장했습니다.' },
];

const values = [
  { icon: 'ri-heart-3-line', title: '열정', desc: '첼시FC를 향한 진심 어린 열정으로 모든 활동을 이끌어 갑니다.' },
  { icon: 'ri-group-line', title: '커뮤니티', desc: '팬들이 함께 하나가 되는 공간을 만들어갑니다.' },
  { icon: 'ri-shield-check-line', title: '공식 인증', desc: '첼시FC 공식 인증 서포터즈 클럽으로서의 자부심과 책임을 다합니다.' },
];

export default function IntroPage() {
  const h1 = useVisible();
  const sec1 = useVisible();
  const sec2 = useVisible();
  const sec3 = useVisible();

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img
          src="https://readdy.ai/api/search-image?query=Chelsea%20FC%20Stamford%20Bridge%20stadium%20exterior%20with%20blue%20sky%2C%20iconic%20football%20ground%2C%20clean%20architectural%20photography%2C%20dramatic%20perspective%2C%20blue%20and%20white%20tones%2C%20professional%20sports%20venue%20photography&width=1800&height=600&seq=chelsea-intro-hero-2026&orientation=landscape"
          alt="Chelsea FC Korea Intro"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="text-accent-400 text-xs uppercase tracking-[0.3em] font-semibold mb-3" style={{ fontFamily: 'var(--font-label)' }}>
            About Us
          </p>
          <h1 className="text-white text-5xl md:text-6xl" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.03em' }}>
            소개
          </h1>
        </div>
      </section>

      {/* About Text */}
      <section className="py-16 md:py-24 bg-background-50">
        <div ref={h1.ref} className="max-w-4xl mx-auto px-6 md:px-12">
          <div className={`transition-all duration-700 ${h1.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="w-10 h-0.5 bg-accent-500 mb-5"></div>
            <h2 className="text-3xl md:text-4xl text-foreground-950 mb-6" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.02em' }}>
              첼시FC <span className="text-accent-500">대한민국</span> 공식 서포터즈 클럽
            </h2>
            <div className="space-y-4 text-foreground-600 text-base leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
              <p>
                저희는 2017년부터 첼시FC를 사랑하는 대한민국 팬들이 모여 만든 공식 서포터즈 클럽입니다.
                단순한 팬 모임을 넘어서, 공식 구단의 인증을 받은 한국의 유일한 공식 서포터즈 클럽입니다.
              </p>
              <p>
                매 시즌 다양한 행사를 통해 팬들이 함께 경기를 즐기고, 첼시FC의 문화를 나누며, 서로를 응원합니다.
                단체 관람, 풋살 대회, 전시회 등 활발한 활동으로 국내 최대 첼시 팬 커뮤니티로 성장했습니다.
              </p>
              <p>
                인스타그램 21K+ 팔로워와 함께, 저희 커뮤니티는 계속 성장하고 있습니다. 
                첼시를 사랑하는 모든 분들이 함께할 수 있는 공간입니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section ref={sec1.ref} className="py-16 md:py-20 bg-background-100">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <div className={`text-center mb-12 transition-all duration-700 ${sec1.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h3 className="text-3xl md:text-4xl text-foreground-950" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.03em' }}>
              우리의 <span className="text-accent-500">가치</span>
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <div
                key={v.title}
                className={`bg-background-50 border border-background-200 rounded-lg p-7 text-center transition-all duration-700 ${
                  sec1.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: sec1.visible ? `${i * 0.12}s` : '0s' }}
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary-100 mx-auto mb-4">
                  <i className={`${v.icon} text-primary-500 text-xl`}></i>
                </div>
                <h4 className="text-foreground-900 font-bold text-lg mb-2" style={{ fontFamily: 'var(--font-body)' }}>{v.title}</h4>
                <p className="text-foreground-600 text-sm leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section ref={sec2.ref} className="py-16 md:py-24 bg-background-50">
        <div className="max-w-3xl mx-auto px-6 md:px-12">
          <div className={`mb-12 transition-all duration-700 ${sec2.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="w-10 h-0.5 bg-accent-500 mb-4"></div>
            <h3 className="text-3xl md:text-4xl text-foreground-950" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.03em' }}>
              우리의 <span className="text-accent-500">역사</span>
            </h3>
          </div>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-background-200"></div>
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <div
                  key={item.year}
                  className={`relative flex gap-8 transition-all duration-700 ${
                    sec2.visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'
                  }`}
                  style={{ transitionDelay: sec2.visible ? `${i * 0.1}s` : '0s' }}
                >
                  <div className="relative flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-accent-500 flex items-center justify-center">
                      <span className="text-white text-xs font-black" style={{ fontFamily: 'var(--font-heading)' }}>{item.year.slice(2)}</span>
                    </div>
                  </div>
                  <div className="flex-1 pb-2">
                    <div className="text-accent-600 text-xs font-bold mb-0.5" style={{ fontFamily: 'var(--font-label)' }}>{item.year}</div>
                    <h4 className="text-foreground-900 font-bold text-base mb-1" style={{ fontFamily: 'var(--font-body)' }}>{item.title}</h4>
                    <p className="text-foreground-600 text-sm leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section ref={sec3.ref} className="py-16 md:py-20 bg-primary-600">
        <div className={`max-w-3xl mx-auto px-6 md:px-12 text-center transition-all duration-700 ${sec3.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h3 className="text-white text-4xl md:text-5xl mb-4" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.03em' }}>
            지금 <span className="text-accent-400">함께</span> 하세요
          </h3>
          <p className="text-white/70 text-sm md:text-base mb-8" style={{ fontFamily: 'var(--font-body)' }}>
            첼시FC 공식 서포터즈 클럽의 일원이 되어 다양한 활동에 참여해보세요.
          </p>
          <a
            href="https://cafe.naver.com/cfckor"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white px-8 py-3 font-semibold rounded-md transition-all duration-200 cursor-pointer whitespace-nowrap"
            style={{ fontFamily: 'var(--font-label)' }}
          >
            네이버 카페 바로가기
            <i className="ri-arrow-right-line"></i>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}