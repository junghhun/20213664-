import { useEffect, useState } from 'react';

export default function AiScanningOverlay() {
  const [lines, setLines] = useState<Array<{ id: number; left: number; delay: number; speed: number }>>([]);

  useEffect(() => {
    const newLines = Array.from({ length: 5 }, (_, i) => ({
      id: i,
      left: Math.random() * 90 + 5,
      delay: Math.random() * 3,
      speed: 1.5 + Math.random() * 2,
    }));
    setLines(newLines);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[2]">
      {lines.map((line) => (
        <div
          key={line.id}
          className="absolute top-0 w-px bg-gradient-to-b from-transparent via-accent-400/30 to-transparent animate-scan-line"
          style={{
            left: `${line.left}%`,
            height: '100%',
            animationDelay: `${line.delay}s`,
            animationDuration: `${line.speed}s`,
          }}
        />
      ))}
      {/* Horizontal scan line */}
      <div
        className="absolute left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-400/20 to-transparent animate-scan-horizontal"
        style={{ animationDuration: '3s' }}
      />
    </div>
  );
}