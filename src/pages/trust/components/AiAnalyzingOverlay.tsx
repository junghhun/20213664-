import { useEffect, useState } from 'react';

const steps = [
  '데이터베이스 검색 중...',
  '보도 이력 크롤링 중...',
  '교차 검증 분석 중...',
  '신뢰도 점수 계산 중...',
];

export default function AiAnalyzingOverlay({ visible }: { visible: boolean }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [dots, setDots] = useState('');

  useEffect(() => {
    if (!visible) {
      setCurrentStep(0);
      setDots('');
      return;
    }

    const dotInterval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? '' : prev + '.'));
    }, 400);

    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length);
    }, 1200);

    return () => {
      clearInterval(dotInterval);
      clearInterval(stepInterval);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="flex flex-col items-center justify-center py-16">
      {/* AI Brain Icon with pulsing ring */}
      <div className="relative mb-6">
        <div className="absolute inset-0 w-20 h-20 rounded-full border-2 border-accent-500/30 animate-ping" style={{ animationDuration: '1.5s' }}></div>
        <div className="absolute inset-0 w-20 h-20 rounded-full border border-accent-500/50 animate-pulse-glow"></div>
        <div className="relative w-20 h-20 flex items-center justify-center rounded-full bg-accent-100">
          <i className="ri-robot-line text-accent-600 text-2xl"></i>
        </div>
      </div>

      {/* Animated dots background */}
      <div className="flex items-center gap-1.5 mb-4">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-accent-500"
            style={{
              animation: `typingBlink 1s step-end infinite`,
              animationDelay: `${i * 0.2}s`,
            }}
          ></div>
        ))}
      </div>

      {/* Current step with typing effect */}
      <div className="relative">
        <p
          className="text-foreground-600 text-sm font-medium tracking-wide"
          style={{ fontFamily: 'var(--font-label)' }}
        >
          {steps[currentStep]}
          <span className="animate-typing-blink text-accent-500 font-bold">|</span>
        </p>
      </div>

      {/* Progress bar */}
      <div className="mt-5 w-52 h-1 bg-background-200 rounded-full overflow-hidden">
        <div className="h-full bg-accent-500 animate-data-flow rounded-full" style={{ width: '100%' }}></div>
      </div>

      {/* Matrix-style data rain hint */}
      <p className="text-foreground-400 text-[10px] mt-4 opacity-60" style={{ fontFamily: 'var(--font-label)' }}>
        AI Credibility Engine v2.1
      </p>
    </div>
  );
}