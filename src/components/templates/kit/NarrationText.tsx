import React from 'react';
import { PauseIcon, Volume2Icon } from 'lucide-react';
import { useNarration } from '../../../contexts/NarrationContext';

interface Props {
  /** Show a play/pause button (for templates without their own player). */
  control?: boolean;
}

/**
 * The words being narrated, always on screen as plain text so they can be read
 * by eye or by a screen reader. The current line is highlighted while it's spoken.
 */
export function NarrationText({ control = false }: Props) {
  const n = useNarration();
  if (!n) return null;
  const active = n.playing || n.progress > 0 && n.progress < 1;
  return (
    <section aria-label="Narration text" className="w-full border-t border-hair bg-white px-6 py-8 text-ink md:px-14">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs text-crier">Read along · {n.supported ? 'narrated by your device’s voice' : 'text version'}</p>
        {control &&
        <button type="button" onClick={n.toggle} disabled={!n.supported} className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full bg-crier px-4 text-sm font-bold text-white transition-colors duration-150 hover:bg-crierdeep disabled:opacity-40">
            {n.playing ? <PauseIcon className="h-4 w-4" /> : <Volume2Icon className="h-4 w-4" />}
            {n.playing ? 'Pause' : 'Read aloud'}
          </button>
        }
      </div>
      <ol className="mt-4 max-w-3xl space-y-1">
        {n.lines.map((line: string, i: number) => {
          const current = active && i === n.index;
          return (
            <li key={i} aria-current={current ? 'true' : undefined} className={`rounded-[10px] px-3 py-1.5 text-base leading-relaxed transition-colors duration-150 md:text-lg ${current ? 'bg-crierlight text-ink' : 'text-ink/70'}`}>
              {line}
            </li>);

        })}
      </ol>
    </section>);

}