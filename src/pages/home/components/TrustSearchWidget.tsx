import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase';

interface QuickResult {
  id: number;
  name: string;
  tier: number;
  reliability_score: number;
  affiliation: string;
}

const tierBadge: Record<number, string> = {
  1: 'bg-accent-500 text-white',
  2: 'bg-primary-500 text-white',
  3: 'bg-secondary-500 text-white',
  4: 'bg-foreground-400 text-white',
  5: 'bg-foreground-700 text-white',
};

export default function TrustSearchWidget() {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [results, setResults] = useState<QuickResult[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const searchTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleInput = (value: string) => {
    setQuery(value);
    if (searchTimeout.current) clearTimeout(searchTimeout.current);

    if (!value.trim()) {
      setResults([]);
      return;
    }

    searchTimeout.current = setTimeout(async () => {
      const q = value.trim().toLowerCase();
      try {
        const { data } = await supabase
          .from('journalist_credibility')
          .select('id, name, tier, reliability_score, affiliation')
          .or(`name.ilike.*${q}*,affiliation.ilike.*${q}*`)
          .order('tier', { ascending: true })
          .limit(4);
        setResults(data || []);
      } catch {
        setResults([]);
      }
    }, 300);
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      {/* Label */}
      <div className="flex items-center gap-2 mb-2">
        <div className="w-6 h-6 flex items-center justify-center rounded-full bg-accent-100">
          <i className="ri-robot-line text-accent-600 text-xs"></i>
        </div>
        <span className="text-foreground-800 text-sm font-semibold" style={{ fontFamily: 'var(--font-label)' }}>
          기자 신뢰도 검증
        </span>
      </div>

      {/* Search input + button */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            value={query}
            onChange={(e) => handleInput(e.target.value)}
            onFocus={() => setFocused(true)}
            placeholder="기자 이름 입력 (예: Fabrizio Romano)"
            className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-background-200 bg-white text-sm text-foreground-800 placeholder:text-foreground-400 focus:outline-none focus:border-accent-400 transition-colors"
            style={{ fontFamily: 'var(--font-body)' }}
          />
          <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-foreground-400 text-sm"></i>
        </div>
        <Link
          to={`/trust${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-accent-500 text-white text-sm font-semibold hover:bg-accent-600 transition-colors cursor-pointer whitespace-nowrap"
          style={{ fontFamily: 'var(--font-label)' }}
        >
          분석
          <i className="ri-arrow-right-line text-sm"></i>
        </Link>
      </div>

      {/* Dropdown results */}
      {focused && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-background-200 rounded-lg shadow-sm z-30 overflow-hidden">
          {results.map((r) => (
            <Link
              key={r.id}
              to={`/trust?q=${encodeURIComponent(r.name)}`}
              onClick={() => setFocused(false)}
              className="flex items-center gap-3 px-3 py-2.5 hover:bg-background-50 transition-colors cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full bg-background-100 flex items-center justify-center shrink-0">
                <i className="ri-user-line text-foreground-400 text-sm"></i>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-foreground-800 text-xs font-medium truncate" style={{ fontFamily: 'var(--font-body)' }}>
                    {r.name}
                  </span>
                  <span className={`text-[9px] font-semibold px-1 py-0.5 rounded-full ${tierBadge[r.tier] || tierBadge[3]} whitespace-nowrap`} style={{ fontFamily: 'var(--font-label)' }}>
                    T{r.tier}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-foreground-400 text-[10px] truncate" style={{ fontFamily: 'var(--font-label)' }}>{r.affiliation}</span>
                  <span className="text-accent-600 text-[10px] font-bold" style={{ fontFamily: 'var(--font-label)' }}>{r.reliability_score}%</span>
                </div>
              </div>
              <i className="ri-search-line text-foreground-300 text-xs"></i>
            </Link>
          ))}
          <Link
            to={`/trust${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`}
            onClick={() => setFocused(false)}
            className="block text-center py-2 text-accent-600 text-xs font-medium hover:bg-background-50 transition-colors cursor-pointer border-t border-background-100"
            style={{ fontFamily: 'var(--font-label)' }}
          >
            전체 결과 보기
            <i className="ri-arrow-right-line ml-1"></i>
          </Link>
        </div>
      )}
    </div>
  );
}