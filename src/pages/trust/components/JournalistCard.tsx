import { useState } from 'react';

interface JournalistData {
  id: number;
  name: string;
  affiliation: string;
  tier: number;
  reliability_score: number;
  transfer_accuracy: number;
  analysis_summary: string;
  detailed_analysis: string;
  notable_scoops: Array<{ scoop: string; result: string }>;
  specialties: string;
  image_url: string | null;
}

const tierConfig: Record<number, { label: string; bg: string; text: string; border: string }> = {
  1: { label: 'Tier 1 · Here We Go', bg: 'bg-accent-500', text: 'text-white', border: 'border-accent-500' },
  2: { label: 'Tier 2 · 신뢰', bg: 'bg-primary-500', text: 'text-white', border: 'border-primary-500' },
  3: { label: 'Tier 3 · 참고', bg: 'bg-secondary-500', text: 'text-white', border: 'border-secondary-500' },
  4: { label: 'Tier 4 · 의심', bg: 'bg-foreground-400', text: 'text-white', border: 'border-foreground-400' },
  5: { label: 'Tier 5 · 불신', bg: 'bg-foreground-700', text: 'text-white', border: 'border-foreground-700' },
};

const scoreColor = (score: number) => {
  if (score >= 85) return 'text-accent-600';
  if (score >= 70) return 'text-primary-600';
  if (score >= 50) return 'text-secondary-600';
  return 'text-foreground-500';
};

const tierAccentColor = (tier: number) => {
  if (tier <= 2) return 'text-accent-600';
  if (tier === 3) return 'text-primary-600';
  return 'text-foreground-500';
};

export default function JournalistCard({ data }: { data: JournalistData }) {
  const [expanded, setExpanded] = useState(false);
  const tc = tierConfig[data.tier] || tierConfig[3];

  return (
    <div className={`bg-white border border-background-200 rounded-lg overflow-hidden transition-all duration-300 ${expanded ? 'shadow-sm' : ''}`}>
      <div
        onClick={() => setExpanded(!expanded)}
        className="p-5 cursor-pointer group"
      >
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 bg-background-100 border-2 border-background-200 flex items-center justify-center">
            {data.image_url ? (
              <img src={data.image_url} alt={data.name} className="w-full h-full object-cover" />
            ) : (
              <i className="ri-user-line text-foreground-400 text-xl"></i>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <h3
                className="text-foreground-900 text-base font-bold truncate"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {data.name}
              </h3>
              <span
                className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${tc.bg} ${tc.text} whitespace-nowrap`}
                style={{ fontFamily: 'var(--font-label)' }}
              >
                {tc.label}
              </span>
            </div>
            <p className="text-foreground-500 text-xs mb-2 truncate" style={{ fontFamily: 'var(--font-label)' }}>
              {data.affiliation}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-3">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-foreground-400 text-[10px] uppercase tracking-wider" style={{ fontFamily: 'var(--font-label)' }}>
                    신뢰도
                  </span>
                  <span className={`text-xs font-bold ${scoreColor(data.reliability_score)}`} style={{ fontFamily: 'var(--font-label)' }}>
                    {data.reliability_score}%
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-background-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${data.reliability_score >= 85 ? 'bg-accent-500' : data.reliability_score >= 70 ? 'bg-primary-500' : data.reliability_score >= 50 ? 'bg-secondary-500' : 'bg-foreground-400'}`}
                    style={{ width: `${data.reliability_score}%` }}
                  ></div>
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-foreground-400 text-[10px] uppercase tracking-wider" style={{ fontFamily: 'var(--font-label)' }}>
                    이적 정확도
                  </span>
                  <span className={`text-xs font-bold ${scoreColor(data.transfer_accuracy)}`} style={{ fontFamily: 'var(--font-label)' }}>
                    {data.transfer_accuracy}%
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-background-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${data.transfer_accuracy >= 85 ? 'bg-accent-500' : data.transfer_accuracy >= 70 ? 'bg-primary-500' : data.transfer_accuracy >= 50 ? 'bg-secondary-500' : 'bg-foreground-400'}`}
                    style={{ width: `${data.transfer_accuracy}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="shrink-0 flex items-center">
            <div className="w-7 h-7 flex items-center justify-center rounded-full bg-background-100 group-hover:bg-background-200 transition-colors">
              <i className={`ri-arrow-down-s-line text-foreground-500 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}></i>
            </div>
          </div>
        </div>

        <p className="text-foreground-600 text-xs leading-relaxed mt-3 line-clamp-2" style={{ fontFamily: 'var(--font-body)' }}>
          {data.analysis_summary}
        </p>
      </div>

      {/* Expanded Detail */}
      {expanded && (
        <div className="border-t border-background-200 bg-background-50">
          {/* AI Analysis - Terminal Style */}
          <div className="mx-5 mt-4 border border-accent-500/20 rounded-lg overflow-hidden">
            <div className="bg-secondary-950 px-3 py-2 flex items-center gap-2">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
              </div>
              <span className="text-background-300 text-[9px] font-mono" style={{ fontFamily: 'var(--font-label)' }}>
                ai-credibility-engine — verbose mode
              </span>
              <div className="ml-auto flex items-center gap-1.5">
                <span className="text-accent-500 text-[9px] font-mono" style={{ fontFamily: 'var(--font-label)' }}>
                  <span className="animate-typing-blink">●</span> LIVE
                </span>
              </div>
            </div>
            <div className="p-4 bg-background-50">
              <div className="flex items-start gap-2 mb-3">
                <span className="text-green-600 text-[10px] font-mono mt-0.5 shrink-0">$</span>
                <div className="flex-1">
                  <p className="text-foreground-600 text-xs leading-relaxed whitespace-pre-line" style={{ fontFamily: 'var(--font-body)' }}>
                    {data.detailed_analysis}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-green-600 text-[10px] font-mono">$</span>
                <span className="animate-typing-blink text-green-500 font-mono text-[10px]">█</span>
              </div>
            </div>
          </div>

          {/* Notable Scoops */}
          {data.notable_scoops && data.notable_scoops.length > 0 && (
            <div className="mt-4 mx-5 pb-4">
              <div className="flex items-center gap-1.5 mb-2">
                <div className="w-5 h-5 flex items-center justify-center rounded-full bg-primary-100">
                  <i className="ri-newspaper-line text-primary-600 text-xs"></i>
                </div>
                <span className="text-foreground-700 text-xs font-semibold" style={{ fontFamily: 'var(--font-label)' }}>
                  주요 단독 보도
                </span>
              </div>
              <div className="space-y-1.5">
                {data.notable_scoops.map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-xs py-1 px-2 rounded bg-white border border-background-100">
                    <span className="text-foreground-700" style={{ fontFamily: 'var(--font-body)' }}>{item.scoop}</span>
                    <span
                      className={`font-semibold ml-2 whitespace-nowrap ${
                        item.result === '성사' || item.result === '정확' ? 'text-accent-600' :
                        item.result === '정정보도' ? 'text-foreground-500' :
                        'text-foreground-400'
                      }`}
                      style={{ fontFamily: 'var(--font-label)' }}
                    >
                      {item.result}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Specialties */}
          {data.specialties && (
            <div className="mx-5 pb-4 flex items-center gap-1.5 flex-wrap">
              <span className="text-foreground-400 text-[10px]" style={{ fontFamily: 'var(--font-label)' }}>전문분야:</span>
              {data.specialties.split(',').map((s, i) => (
                <span
                  key={i}
                  className="text-[10px] px-2 py-0.5 rounded-full bg-background-200 text-foreground-500 font-medium"
                  style={{ fontFamily: 'var(--font-label)' }}
                >
                  {s.trim()}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}