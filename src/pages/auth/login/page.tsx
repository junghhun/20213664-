import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const { signIn, user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const redirectTo = searchParams.get('redirect') || '/';

  useEffect(() => {
    if (user) {
      navigate(redirectTo, { replace: true });
    }
  }, [user, navigate, redirectTo]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password.trim()) {
      setError('이메일과 비밀번호를 모두 입력해 주세요.');
      return;
    }

    setSubmitting(true);
    const { error: signInError } = await signIn(email, password);
    setSubmitting(false);

    if (signInError) {
      setError(signInError);
    }
    // Navigation is handled by the useEffect above when user state updates
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background-50 px-4">
      {/* Decorative top bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-500"></div>

      <div className="w-full max-w-md">
        {/* Logo & Title */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary-500 mb-4 cursor-pointer">
            <i className="ri-shield-star-fill text-white text-2xl"></i>
          </Link>
          <h1 className="text-2xl font-bold text-foreground-950" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.04em' }}>
            CHELSEA KOREA
          </h1>
          <p className="text-sm text-foreground-500 mt-1" style={{ fontFamily: 'var(--font-body)' }}>
            공식 서포터즈 클럽 로그인
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-lg p-8 border border-background-200">
          {error && (
            <div className="mb-5 p-3 rounded-md bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-2" style={{ fontFamily: 'var(--font-body)' }}>
              <i className="ri-error-warning-line mt-0.5 flex-shrink-0"></i>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="login-email" className="block text-sm font-medium text-foreground-700 mb-1.5" style={{ fontFamily: 'var(--font-label)' }}>
                이메일
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="chelsea@example.com"
                className="w-full px-4 py-2.5 rounded-md border border-background-200 bg-white text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all"
                style={{ fontFamily: 'var(--font-body)' }}
                autoComplete="email"
              />
            </div>

            <div>
              <label htmlFor="login-password" className="block text-sm font-medium text-foreground-700 mb-1.5" style={{ fontFamily: 'var(--font-label)' }}>
                비밀번호
              </label>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="비밀번호를 입력하세요"
                className="w-full px-4 py-2.5 rounded-md border border-background-200 bg-white text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all"
                style={{ fontFamily: 'var(--font-body)' }}
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 px-4 rounded-md bg-primary-500 text-white font-semibold text-sm hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all whitespace-nowrap cursor-pointer"
              style={{ fontFamily: 'var(--font-label)' }}
            >
              {submitting ? (
                <span className="flex items-center justify-center gap-2">
                  <i className="ri-loader-4-line animate-spin"></i>
                  로그인 중...
                </span>
              ) : (
                '로그인'
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-background-200 text-center">
            <p className="text-sm text-foreground-500" style={{ fontFamily: 'var(--font-body)' }}>
              아직 계정이 없으신가요?{' '}
              <Link
                to={`/signup${redirectTo !== '/' ? `?redirect=${encodeURIComponent(redirectTo)}` : ''}`}
                className="text-primary-500 font-medium hover:text-primary-600 transition-colors cursor-pointer"
              >
                회원가입
              </Link>
            </p>
          </div>
        </div>

        {/* Back to home */}
        <div className="text-center mt-6">
          <Link
            to="/"
            className="text-sm text-foreground-500 hover:text-foreground-800 transition-colors cursor-pointer inline-flex items-center gap-1"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            <i className="ri-arrow-left-line text-xs"></i>
            홈으로 돌아가기
          </Link>
        </div>
      </div>
    </div>
  );
}