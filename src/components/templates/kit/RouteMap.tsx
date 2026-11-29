import React from 'react';
import { AiStoryPlace } from '../../../types/aiStory';

interface RouteMapProps {
  places: AiStoryPlace[];
  /** Index of the highlighted stop. */
  active?: number;
  line?: string;
  dot?: string;
  grid?: string;
  label?: string;
  showLabels?: boolean;
  onPick?: (index: number) => void;
  className?: string;
}

/** Stylised, not-to-scale route map: dot grid, curved path, stops. */
export function RouteMap({ places, active = -1, line = '#1f3c88', dot = '#1f3c88', grid = '#c9cfdb', label = '#0f131c', showLabels = true, onPick, className = '' }: RouteMapProps) {
  const d = places.reduce((acc, p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const prev = places[i - 1];
    const cx = (prev.x + p.x) / 2;
    const cy = Math.min(prev.y, p.y) - 8;
    return `${acc} Q ${cx} ${cy} ${p.x} ${p.y}`;
  }, '');
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        {Array.from({ length: 21 }).map((_, x) =>
        Array.from({ length: 21 }).map((__, y) => <circle key={`${x}-${y}`} cx={x * 5} cy={y * 5} r="0.35" fill={grid} />)
        )}
        <path d={d} fill="none" stroke={line} strokeWidth="0.8" strokeDasharray="2 1.5" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 3 }} />
      </svg>
      {places.map((p, i) => {
        const on = i === active;
        const Tag = onPick ? 'button' : 'div';
        return (
          <Tag
            key={p.name}
            {...onPick ? { type: 'button' as const, onClick: () => onPick(i), 'aria-label': p.name } : {}}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}>
            
            <span className="relative flex items-center justify-center">
              {on && <span className="absolute h-10 w-10 rounded-full opacity-25" style={{ background: dot }} />}
              <span className="block rounded-full border-[3px] border-white shadow" style={{ background: dot, width: on ? 22 : 16, height: on ? 22 : 16 }} />
            </span>
            {showLabels &&
            <span className="absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap font-mono text-[11px] font-semibold" style={{ color: label }}>
                {p.name}
              </span>
            }
          </Tag>);

      })}
    </div>);

}