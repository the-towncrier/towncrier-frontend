import React from 'react';
import { PauseIcon, PlayIcon, RotateCcwIcon, RotateCwIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { formatTime, usePlayback } from '../../../hooks/usePlayback';

/** A podcast-style episode card. */
export function MediaPodcast({ story }: TemplateProps) {
  const m = story.media;
  const { playing, t, progress, toggle, seek } = usePlayback(m.seconds);
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <div className="mx-auto grid max-w-4xl items-center gap-8 rounded-[32px] bg-white p-6 shadow-[0_24px_60px_rgba(31,60,136,0.15)] md:grid-cols-[260px_1fr] md:p-8">
        <div className="relative aspect-square overflow-hidden rounded-[24px] bg-crier">
          <img src={story.image} alt="" className="h-full w-full object-cover opacity-80 mix-blend-luminosity" />
          <p className="absolute bottom-3 left-4 font-tight text-2xl font-extrabold tracking-[-0.06em] text-white">towncrier</p>
        </div>
        <div>
          <p className="font-mono text-xs text-crier">Episode {story.year} · {m.length}</p>
          <h2 className="mt-2 font-tight text-3xl font-extrabold leading-tight tracking-[-0.04em] text-ink">{m.title}</h2>
          <p className="mt-2 text-stone">{story.hook}</p>
          <input type="range" min={0} max={1000} value={progress * 1000} onChange={(e) => seek(Number(e.target.value) / 1000)} aria-label="Seek" className="mt-6 w-full accent-[#1f3c88]" />
          <div className="flex justify-between font-mono text-xs text-stone"><span>{formatTime(t)}</span><span>{m.length}</span></div>
          <div className="mt-4 flex items-center gap-4">
            <button type="button" aria-label="Back 15 seconds" onClick={() => seek(Math.max(0, (t - 15) / m.seconds))} className="text-ink"><RotateCcwIcon className="h-6 w-6" /></button>
            <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className="flex h-14 w-14 items-center justify-center rounded-full bg-crier text-white">
              {playing ? <PauseIcon className="h-6 w-6" fill="currentColor" /> : <PlayIcon className="ml-0.5 h-6 w-6" fill="currentColor" />}
            </button>
            <button type="button" aria-label="Forward 15 seconds" onClick={() => seek(Math.min(1, (t + 15) / m.seconds))} className="text-ink"><RotateCwIcon className="h-6 w-6" /></button>
          </div>
        </div>
      </div>
    </section>);

}