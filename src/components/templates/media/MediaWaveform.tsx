import React from 'react';
import { PauseIcon, PlayIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { formatTime, usePlayback } from '../../../hooks/usePlayback';

const BARS = Array.from({ length: 72 }, (_, i) => 18 + Math.abs(Math.sin(i * 0.7) * 50) + i * 37 % 23);

/** A big waveform that fills blue as it plays. */
export function MediaWaveform({ story }: TemplateProps) {
  const m = story.media;
  const { playing, t, progress, toggle, seek } = usePlayback(m.seconds);
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <p className="font-mono text-xs text-criersoft">Listen · {m.length}</p>
      <h2 className="mt-2 font-tight text-4xl font-extrabold tracking-[-0.05em] md:text-6xl">{m.title}</h2>
      <div className="mt-10 flex items-center gap-6">
        <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-white text-crier transition-transform duration-150 active:scale-95">
          {playing ? <PauseIcon className="h-8 w-8" fill="currentColor" /> : <PlayIcon className="ml-1 h-8 w-8" fill="currentColor" />}
        </button>
        <div className="flex h-24 flex-1 cursor-pointer items-center gap-[3px]" onClick={(e) => {const r = e.currentTarget.getBoundingClientRect();seek((e.clientX - r.left) / r.width);}}>
          {BARS.map((h, i) =>
          <span key={i} className={`flex-1 rounded-full transition-colors duration-150 ${i / BARS.length <= progress ? 'bg-tc-sun' : 'bg-white/30'}`} style={{ height: `${h}%` }} />
          )}
        </div>
      </div>
      <div className="mt-4 flex justify-between font-mono text-xs text-criersoft">
        <span>{formatTime(t)}</span>
        <span>{m.note}</span>
        <span>{m.length}</span>
      </div>
    </section>);

}