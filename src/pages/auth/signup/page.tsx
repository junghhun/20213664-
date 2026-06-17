import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { signUp, user } = useAuth();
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

    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      setError('모든 필드를 입력해 주세요.');
      return;
    }

    if (password.length < 6) {
      setError('비밀번호는 최소 6자 이상이어야 합니다.');
      return;
    }

    if (password !== confirmPassword) {
      setError('비밀번호가 일치하지 않습니다.');
      return;
    }

    setSubmitting(true);
    const { error: signUpError, needsConfirmation } = await signUp(email, password);
    setSubmitting(false);

    if (signUpError) {
      setError(signUpError);
      return;
    }

    if (needsConfirmation) {
      setSuccess(true);
    }
    // If no confirmation needed, user is auto-logged-in and useEffect will navigate
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-50 px-4">
        <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-500"></div>

        <div className="w-full max-w-md text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent-100 mb-5">
            <i className="ri-mail-send-line text-accent-500 text-2xl"></i>
          </div>
          <h2 className="text-xl font-bold text-foreground-950 mb-2" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.04em' }}>
            인증 이메일 발송 완료
          </h2>
          <p className="text-sm text-foreground-600 mb-6 leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
            <strong>{email}</strong>로 인증 메일을 보냈어요.<br />
            메일함에서 확인 링크를 클릭하면 가입이 완료됩니다!
          </p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap cursor-pointer"
            style={{ fontFamily: 'var(--font-label)' }}
          >
            로그인 페이지로 이동
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background-50 px-4">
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
            공식 서포터즈 클럽 가입
          </p>
        </div>

        {/* Signup Card */}
        <div className="bg-white rounded-lg p-8 border border-background-200">
          {error && (
            <div className="mb-5 p-3 rounded-md bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-2" style={{ fontFamily: 'var(--font-body)' }}>
              <i className="ri-error-warning-line mt-0.5 flex-shrink-0"></i>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="signup-email" className="block text-sm font-medium text-foreground-700 mb-1.5" style={{ fontFamily: 'var(--font-label)' }}>
                이메일
              </label>
              <input
                id="signup-email"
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
              <label htmlFor="signup-password" className="block text-sm font-medium text-foreground-700 mb-1.5" style={{ fontFamily: 'var(--font-label)' }}>
                비밀번호
              </label>
              <input
                id="signup-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="최소 6자 이상"
                className="w-full px-4 py-2.5 rounded-md border border-background-200 bg-white text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all"
                style={{ fontFamily: 'var(--font-body)' }}
                autoComplete="new-password"
              />
            </div>

            <div>
              <label htmlFor="signup-confirm" className="block text-sm font-medium text-foreground-700 mb-1.5" style={{ fontFamily: 'var(--font-label)' }}>
                비밀번호 확인
              </label>
              <input
                id="signup-confirm"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="비밀번호를 다시 입력하세요"
                className="w-full px-4 py-2.5 rounded-md border border-background-200 bg-white text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all"
                style={{ fontFamily: 'var(--font-body)' }}
                autoComplete="new-password"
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
                  가입 중...
                </span>
              ) : (
                '회원가입'
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-background-200 text-center">
            <p className="text-sm text-foreground-500" style={{ fontFamily: 'var(--font-body)' }}>
              이미 계정이 있으신가요?{' '}
              <Link
                to={`/login${redirectTo !== '/' ? `?redirect=${encodeURIComponent(redirectTo)}` : ''}`}
                className="text-primary-500 font-medium hover:text-primary-600 transition-colors cursor-pointer"
              >
                로그인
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