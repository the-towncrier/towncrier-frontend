import React from 'react';
import { PauseIcon, PlayIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { usePlayback } from '../../../hooks/usePlayback';
import { Gangan } from '../../mascot/Gangan';

/** Gangan narrates, with live captions underneath. */
export function MediaNarrator({ story }: TemplateProps) {
  const m = story.media;
  const { playing, progress, toggle } = usePlayback(m.seconds);
  const line = m.transcript[Math.min(m.transcript.length - 1, Math.floor(progress * m.transcript.length))];
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <div className="grid items-center gap-10 md:grid-cols-12">
        <div className="flex justify-center md:col-span-4">
          <Gangan mood={playing ? 'excited' : 'happy'} talking={playing} size={260} trackCursor={false} label="Gangan narrating" />
        </div>
        <div className="md:col-span-8">
          <p className="font-mono text-xs text-criersoft">Narrated by Gangan · {m.length}</p>
          <p className="mt-4 min-h-[2.4em] font-serif text-4xl italic leading-tight md:text-5xl" aria-live="polite">“{playing || progress > 0 ? line : m.transcript[0]}”</p>
          <button type="button" onClick={toggle} className="mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-white px-7 font-tight font-bold text-crier">
            {playing ? <PauseIcon className="h-5 w-5" fill="currentColor" /> : <PlayIcon className="h-5 w-5" fill="currentColor" />} {playing ? 'Pause' : 'Let Gangan tell it'}
          </button>
          <div className="mt-6 h-1 rounded-full bg-white/20"><div className="h-full rounded-full bg-tc-sun" style={{ width: `${progress * 100}%` }} /></div>
        </div>
      </div>
    </section>);

}