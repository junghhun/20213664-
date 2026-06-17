export default function Footer() {
  const socialLinks = [
    { icon: 'ri-instagram-line', href: 'https://instagram.com/chelseafckorea', label: '인스타그램' },
    { icon: 'ri-facebook-circle-line', href: 'https://facebook.com/cfckor', label: '페이스북' },
    { icon: 'ri-chat-3-line', href: 'https://cafe.naver.com/cfckor', label: '네이버 카페' },
    { icon: 'ri-mail-line', href: 'mailto:cfckor@gmail.com', label: '이메일' },
  ];

  return (
    <footer className="bg-secondary-950 text-background-200">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-14 md:py-16">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 flex items-center justify-center rounded-full bg-primary-500">
                <i className="ri-shield-star-fill text-white text-base"></i>
              </div>
              <div>
                <span
                  className="text-xl font-black text-white"
                  style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.04em' }}
                >
                  CHELSEA <span className="text-accent-500">KOREA.</span>
                </span>
              </div>
            </div>
            <p
              className="text-background-400 text-xs leading-relaxed"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              구단 공식 서포터즈 클럽으로써 국내 팬 여러분과 항상 함께합니다.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-x-16 gap-y-2">
            <div className="flex flex-col gap-2">
              {[
                { label: '소개', href: '/intro', internal: true },
                { label: '행사', href: '/events', internal: true },
                { label: '커뮤니티', href: '/community', internal: true },
                { label: '신뢰도', href: '/trust', internal: true },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-background-500 hover:text-accent-400 text-sm transition-colors cursor-pointer"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              {[
                { label: '직관 (네이버 카페)', href: 'https://cafe.naver.com/cfckor' },
                { label: '쇼핑', href: 'https://store.chelseafc.com/' },
                { label: '소식 (인스타그램)', href: 'https://instagram.com/chelseafckorea' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-background-500 hover:text-accent-400 text-sm transition-colors cursor-pointer flex items-center gap-1"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {link.label}
                  <i className="ri-external-link-line text-xs opacity-50"></i>
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div className="flex items-center gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-secondary-800 hover:bg-accent-500 text-background-300 hover:text-white transition-all duration-200 cursor-pointer"
              >
                <i className={`${s.icon} text-base`}></i>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-secondary-800 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p
            className="text-background-600 text-xs"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            © 2026 Chelsea FC Official Supporters Club, South Korea
          </p>
          <div className="flex items-center gap-1">
            <i className="ri-shield-star-fill text-primary-500 text-xs"></i>
            <span className="text-background-600 text-xs" style={{ fontFamily: 'var(--font-label)' }}>
              Since 2017
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}