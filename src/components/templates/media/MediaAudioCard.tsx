import React from 'react';
import { PauseIcon, PlayIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { formatTime, usePlayback } from '../../../hooks/usePlayback';

/** A compact audio card: cover, title, play, seekable bar. Quiet default. */
export function MediaAudioCard({ story }: TemplateProps) {
  const m = story.media;
  const { playing, t, progress, toggle, seek } = usePlayback(m.seconds);
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:py-20">
      <div className="mx-auto flex max-w-2xl items-center gap-5 rounded-[24px] bg-white p-4 shadow-[0_20px_40px_rgba(31,60,136,0.12)]">
        <img src={story.image} alt="" className="h-24 w-24 shrink-0 rounded-[16px] object-cover" />
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[11px] text-crier">Listen · {m.length}</p>
          <p className="truncate font-tight text-lg font-bold text-ink">{m.title}</p>
          <input type="range" min={0} max={1000} value={progress * 1000} onChange={(e) => seek(Number(e.target.value) / 1000)} aria-label="Seek" className="mt-2 w-full accent-[#1f3c88]" />
          <p className="flex justify-between font-mono text-[10px] text-stone"><span>{formatTime(t)}</span><span>{m.length}</span></p>
        </div>
        <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-crier text-white transition-transform duration-100 active:scale-95">{playing ? <PauseIcon className="h-6 w-6" /> : <PlayIcon className="ml-0.5 h-6 w-6" />}</button>
      </div>
    </section>);

}