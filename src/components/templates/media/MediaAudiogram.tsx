import React from 'react';
import { PauseIcon, PlayIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { usePlayback } from '../../../hooks/usePlayback';
import { TowncrierMark } from '../../brand/TowncrierLogo';

/** A square, shareable audiogram: quote, waveform, brand mark. */
export function MediaAudiogram({ story }: TemplateProps) {
  const m = story.media;
  const { playing, progress, toggle } = usePlayback(m.seconds);
  const bars = Array.from({ length: 36 }, (_, i) => 20 + Math.abs(Math.sin(i * 1.7) * 60) + i % 5 * 4);
  return (
    <section className="flex w-full justify-center bg-crierlight px-6 py-16 md:py-20">
      <div className="flex aspect-square w-full max-w-[460px] flex-col rounded-[28px] bg-crier p-7 text-white">
        <div className="flex items-center justify-between"><TowncrierMark className="h-7 w-7 text-tc-sun" /><span className="font-mono text-xs text-criersoft">{m.length}</span></div>
        <p className="mt-6 font-tight text-2xl font-bold leading-snug">“{story.quote.text}”</p>
        <div className="mt-auto flex h-20 items-end gap-1" aria-hidden>
          {bars.map((h, i) => <span key={i} className={`flex-1 rounded-full ${i / bars.length <= progress ? 'bg-tc-sun' : 'bg-white/30'}`} style={{ height: `${h}%` }} />)}
        </div>
        <div className="mt-5 flex items-center gap-3">
          <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-crier">{playing ? <PauseIcon className="h-5 w-5" /> : <PlayIcon className="ml-0.5 h-5 w-5" />}</button>
          <span className="text-sm">{m.title}</span>
        </div>
      </div>
    </section>);

}