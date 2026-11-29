import React from 'react';
import { PauseIcon, PlayIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { formatTime, usePlayback } from '../../../hooks/usePlayback';

/** Transcript lines highlight as they're spoken; tap a line to jump to it. */
export function MediaListenAlong({ story }: TemplateProps) {
  const m = story.media;
  const n = m.transcript.length;
  const { playing, t, progress, toggle, seek } = usePlayback(m.seconds);
  const cur = Math.min(n - 1, Math.floor(progress * n));
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:py-20">
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center gap-4">
          <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className="flex h-14 w-14 items-center justify-center rounded-full bg-crier text-white">{playing ? <PauseIcon className="h-6 w-6" /> : <PlayIcon className="ml-0.5 h-6 w-6" />}</button>
          <div><p className="font-tight text-lg font-bold">{m.title}</p><p className="font-mono text-xs text-stone">{formatTime(t)} / {m.length}</p></div>
        </div>
        <ol className="mt-8 space-y-2">
          {m.transcript.map((line, i) =>
          <li key={i}>
              <button type="button" onClick={() => seek(i / n)} className={`w-full rounded-[14px] px-4 py-3 text-left text-lg leading-relaxed transition-colors duration-150 ${i === cur && (playing || progress > 0) ? 'bg-tc-sun text-ink' : 'text-ink/60 hover:bg-crierlight'}`}>{line}</button>
            </li>
          )}
        </ol>
      </div>
    </section>);

}