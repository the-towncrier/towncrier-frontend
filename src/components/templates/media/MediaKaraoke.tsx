import React from 'react';
import { PauseIcon, PlayIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { usePlayback } from '../../../hooks/usePlayback';

/** One line at a time, filling word by word like karaoke. */
export function MediaKaraoke({ story }: TemplateProps) {
  const m = story.media;
  const { playing, progress, toggle } = usePlayback(m.seconds);
  const n = m.transcript.length;
  const li = Math.min(n - 1, Math.floor(progress * n));
  const words = m.transcript[li].split(' ');
  const within = progress * n - li;
  return (
    <section className="flex min-h-[460px] w-full flex-col items-center justify-center bg-crierdeep px-6 py-16 text-center text-white">
      <p className="font-mono text-xs text-criersoft">{m.title}</p>
      <p className="mt-6 max-w-4xl font-anton text-4xl uppercase leading-tight md:text-6xl" aria-live="polite">
        {words.map((w, i) => <span key={i} className={i / words.length < within && progress > 0 ? 'text-tc-sun' : 'text-white/30'}>{w} </span>)}
      </p>
      <p className="mt-4 text-white/40">{m.transcript[li + 1] ?? ''}</p>
      <button type="button" onClick={toggle} className="mt-10 inline-flex h-14 items-center gap-2 rounded-full bg-white px-7 font-tight font-bold text-crier">{playing ? <PauseIcon className="h-5 w-5" fill="currentColor" /> : <PlayIcon className="h-5 w-5" fill="currentColor" />} {playing ? 'Pause' : 'Read along'}</button>
    </section>);

}