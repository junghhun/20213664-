import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

const navItems = [
  { label: '소개', href: '/intro', internal: true },
  { label: '행사', href: '/events', internal: true },
  { label: '커뮤니티', href: '/community', internal: true },
  { label: '신뢰도', href: '/trust', internal: true },
  { label: '직관', href: 'https://cafe.naver.com/cfckor', internal: false },
  { label: '쇼핑', href: 'https://store.chelseafc.com/', internal: false },
  { label: '소식', href: 'https://instagram.com/chelseafckorea', internal: false },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();
  const { user, loading, signOut } = useAuth();
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
  }, [location]);

  const authPages = location.pathname === '/login' || location.pathname === '/signup';

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          authPages || scrolled ? 'bg-white shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="w-full px-6 md:px-12 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group cursor-pointer">
            <div className="w-9 h-9 flex items-center justify-center rounded-full bg-primary-500 overflow-hidden">
              <i className="ri-shield-star-fill text-white text-lg"></i>
            </div>
            <div className="leading-tight">
              <div
                className={`text-xs font-semibold whitespace-nowrap transition-colors ${authPages || scrolled ? 'text-foreground-950' : 'text-white'}`}
                style={{ fontFamily: 'var(--font-body)' }}
              >
                첼시FC 대한민국 공식 서포터즈 클럽
              </div>
              <div
                className={`text-[10px] transition-colors ${authPages || scrolled ? 'text-foreground-500' : 'text-white/70'}`}
                style={{ fontFamily: 'var(--font-label)' }}
              >
                <span className="font-bold mr-1">Since 2017</span>Chelsea FC Official Supporters Club South Korea
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) =>
              item.internal ? (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`text-sm font-medium transition-colors duration-200 hover:text-accent-500 whitespace-nowrap cursor-pointer ${
                    authPages || scrolled ? 'text-foreground-700' : 'text-white'
                  } ${location.pathname === item.href ? 'text-accent-500' : ''}`}
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-sm font-medium transition-colors duration-200 hover:text-accent-500 whitespace-nowrap cursor-pointer flex items-center gap-0.5 ${
                    authPages || scrolled ? 'text-foreground-700' : 'text-white'
                  }`}
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {item.label}
                  <i className="ri-external-link-line text-xs opacity-60"></i>
                </a>
              )
            )}

            {/* Auth Buttons */}
            {!loading && (
              <div className="flex items-center gap-2 ml-2">
                {user ? (
                  <div ref={userMenuRef} className="relative">
                    <button
                      onClick={() => setUserMenuOpen(!userMenuOpen)}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-background-200 hover:bg-background-100 transition-all cursor-pointer"
                    >
                      <div className="w-7 h-7 rounded-full bg-primary-500 flex items-center justify-center">
                        <i className="ri-user-fill text-white text-xs"></i>
                      </div>
                      <span
                        className={`text-xs font-medium whitespace-nowrap ${authPages || scrolled ? 'text-foreground-700' : 'text-white'}`}
                        style={{ fontFamily: 'var(--font-label)' }}
                      >
                        {user.email?.split('@')[0] || '회원'}
                      </span>
                      <i className={`ri-arrow-down-s-line text-xs transition-transform ${userMenuOpen ? 'rotate-180' : ''} ${authPages || scrolled ? 'text-foreground-400' : 'text-white/60'}`}></i>
                    </button>

                    {userMenuOpen && (
                      <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-background-200 py-2 z-50">
                        <div className="px-4 py-2 border-b border-background-100">
                          <p className="text-xs text-foreground-500 truncate" style={{ fontFamily: 'var(--font-body)' }}>
                            {user.email}
                          </p>
                        </div>
                        <button
                          onClick={() => { signOut(); setUserMenuOpen(false); }}
                          className="w-full text-left px-4 py-2.5 text-sm text-foreground-700 hover:bg-background-100 transition-colors cursor-pointer flex items-center gap-2"
                          style={{ fontFamily: 'var(--font-body)' }}
                        >
                          <i className="ri-logout-box-line text-foreground-400"></i>
                          로그아웃
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    to="/login"
                    className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full border text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                      authPages || scrolled
                        ? 'border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white'
                        : 'border-white text-white hover:bg-white hover:text-primary-500'
                    }`}
                    style={{ fontFamily: 'var(--font-label)' }}
                  >
                    <i className="ri-login-circle-line text-sm"></i>
                    로그인
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 cursor-pointer"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="메뉴 열기"
          >
            <span
              className={`block w-5 h-0.5 transition-all duration-300 ${authPages || scrolled ? 'bg-foreground-800' : 'bg-white'} ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`}
            ></span>
            <span
              className={`block w-5 h-0.5 transition-all duration-300 ${authPages || scrolled ? 'bg-foreground-800' : 'bg-white'} ${mobileOpen ? 'opacity-0' : ''}`}
            ></span>
            <span
              className={`block w-5 h-0.5 transition-all duration-300 ${authPages || scrolled ? 'bg-foreground-800' : 'bg-white'} ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`}
            ></span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-40 transition-all duration-300 ${mobileOpen ? 'visible' : 'invisible'}`}>
        <div
          className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${mobileOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setMobileOpen(false)}
        ></div>
        <div
          className={`absolute top-0 right-0 h-full w-72 bg-white shadow-2xl transition-transform duration-300 flex flex-col ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between px-6 py-5 border-b border-background-200">
            <span className="font-semibold text-foreground-900 text-sm" style={{ fontFamily: 'var(--font-label)' }}>
              MENU
            </span>
            <button
              onClick={() => setMobileOpen(false)}
              className="text-foreground-500 hover:text-foreground-900 cursor-pointer text-xl leading-none"
            >
              <i className="ri-close-line"></i>
            </button>
          </div>
          <div className="flex flex-col py-4">
            {navItems.map((item) =>
              item.internal ? (
                <Link
                  key={item.label}
                  to={item.href}
                  className="px-6 py-3.5 text-foreground-800 hover:text-accent-500 hover:bg-background-100 text-sm font-medium transition-colors cursor-pointer"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 text-foreground-800 hover:text-accent-500 hover:bg-background-100 text-sm font-medium transition-colors cursor-pointer flex items-center gap-1"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {item.label}
                  <i className="ri-external-link-line text-xs opacity-50"></i>
                </a>
              )
            )}

            {/* Mobile Auth */}
            {!loading && (
              <div className="mt-2 pt-4 border-t border-background-200 px-6">
                {user ? (
                  <>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center">
                        <i className="ri-user-fill text-white text-xs"></i>
                      </div>
                      <span className="text-xs text-foreground-600 truncate" style={{ fontFamily: 'var(--font-body)' }}>
                        {user.email}
                      </span>
                    </div>
                    <button
                      onClick={() => { signOut(); setMobileOpen(false); }}
                      className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors cursor-pointer flex items-center gap-2"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      <i className="ri-logout-box-line"></i>
                      로그아웃
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-md bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap w-full justify-center"
                    style={{ fontFamily: 'var(--font-label)' }}
                  >
                    <i className="ri-login-circle-line"></i>
                    로그인
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}