const tiers = [
  { tier: 1, label: 'Here We Go', desc: '사실상 공식 발표 수준. 가장 신뢰할 수 있는 소스입니다.', color: 'bg-accent-500', dotColor: 'bg-accent-500' },
  { tier: 2, label: '신뢰', desc: '높은 정확도. 구단 내부 소식에 강하며 크로스체크 후 신뢰 가능.', color: 'bg-primary-500', dotColor: 'bg-primary-500' },
  { tier: 3, label: '참고', desc: '참고할 만한 수준. 단독 보도보다는 확인 보도 위주로 활용하세요.', color: 'bg-secondary-500', dotColor: 'bg-secondary-500' },
  { tier: 4, label: '의심', desc: '낮은 정확도. 재미로 보되 실제 정보로 받아들이지 마세요.', color: 'bg-foreground-400', dotColor: 'bg-foreground-400' },
  { tier: 5, label: '불신', desc: '신뢰할 수 없음. 이 소스의 보도는 무시하는 것이 좋습니다.', color: 'bg-foreground-700', dotColor: 'bg-foreground-700' },
];

export default function TierLegend() {
  return (
    <div className="bg-background-50 border border-background-200 rounded-lg p-4">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-5 h-5 flex items-center justify-center rounded-full bg-accent-100">
          <i className="ri-information-line text-accent-600 text-xs"></i>
        </div>
        <span className="text-foreground-700 text-xs font-semibold" style={{ fontFamily: 'var(--font-label)' }}>
          신뢰도 등급 안내
        </span>
      </div>
      <div className="flex flex-wrap gap-3">
        {tiers.map((t) => (
          <div key={t.tier} className="flex items-center gap-1.5">
            <div className={`w-2.5 h-2.5 rounded-full ${t.dotColor}`}></div>
            <span className="text-foreground-600 text-[11px] font-medium" style={{ fontFamily: 'var(--font-label)' }}>
              Tier {t.tier}: {t.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}