import React from 'react';
import { PauseIcon, PlayIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { useNarration } from '../../../contexts/NarrationContext';
import { formatTime, usePlayback } from '../../../hooks/usePlayback';

const SPEEDS = [0.8, 1, 1.25, 1.5];

/** Narration with listener controls: reading speed and a seekable line-by-line track. */
export function MediaMixer({ story }: TemplateProps) {
  const m = story.media;
  const n = useNarration();
  const { playing, t, progress, toggle, seek } = usePlayback(m.seconds);
  const lines = n?.lines ?? m.transcript;
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-mono text-xs text-criersoft">Listen your way</p>
          <h2 className="mt-2 font-tight text-4xl font-extrabold tracking-[-0.05em] md:text-5xl">{m.title}</h2>
          <p className="mt-4 text-bone/70">{m.note}</p>
          <button type="button" onClick={toggle} className="mt-8 inline-flex h-14 items-center gap-3 rounded-full bg-crier px-7 font-tight font-bold text-white">{playing ? <PauseIcon className="h-5 w-5" /> : <PlayIcon className="h-5 w-5" />}{playing ? 'Pause' : 'Listen'} · {formatTime(t)}</button>
        </div>
        <div className="rounded-[28px] bg-char p-6 md:col-span-7">
          <p className="font-mono text-xs text-criersoft">Reading speed</p>
          <div role="radiogroup" aria-label="Reading speed" className="mt-3 grid grid-cols-4 gap-2">
            {SPEEDS.map((s) =>
            <button key={s} type="button" role="radio" aria-checked={n?.rate === s} onClick={() => n?.setRate(s)} className={`h-12 rounded-[14px] font-mono text-sm transition-colors duration-150 ${n?.rate === s ? 'bg-white text-crier' : 'bg-ash text-bone hover:bg-line'}`}>{s}×</button>
            )}
          </div>
          <p className="mt-6 font-mono text-xs text-criersoft">Jump to a line</p>
          <div className="mt-3 flex h-24 items-end gap-1.5">
            {lines.map((l: string, i: number) =>
            <button key={i} type="button" onClick={() => seek(i / lines.length)} aria-label={`Line ${i + 1}: ${l}`} className={`flex-1 rounded-t-[6px] transition-colors duration-150 ${i / lines.length <= progress && progress > 0 ? 'bg-criersoft' : 'bg-line hover:bg-crier'}`} style={{ height: `${40 + l.length * 7 % 60}%` }} />
            )}
          </div>
        </div>
      </div>
    </section>);

}