import { useState } from 'react';
import { MoveHorizontalIcon } from 'lucide-react';

interface BeforeAfterProps {
  before: string;
  after: string;
  beforeLabel: string;
  afterLabel: string;
  beforeAlt: string;
  afterAlt: string;
  beforeClassName?: string;
}

export function BeforeAfter({ before, after, beforeLabel, afterLabel, beforeAlt, afterAlt, beforeClassName = 'archival' }: BeforeAfterProps) {
  const [pos, setPos] = useState(50);

  return (
    <div className="relative aspect-[16/9] w-full select-none overflow-hidden">
      <img src={after} alt={afterAlt} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
      <img
        src={before}
        alt={beforeAlt}
        className={`absolute inset-0 h-full w-full object-cover ${beforeClassName}`}
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        draggable={false} />
      
      <span className="absolute left-4 top-4 bg-black px-2.5 py-1 font-mono text-xs uppercase text-white">{beforeLabel}</span>
      <span className="absolute right-4 top-4 bg-white px-2.5 py-1 font-mono text-xs uppercase text-black">{afterLabel}</span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-lg">
          <MoveHorizontalIcon className="h-5 w-5" />
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Drag to compare ${beforeLabel} and ${afterLabel}`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
      
    </div>);

}