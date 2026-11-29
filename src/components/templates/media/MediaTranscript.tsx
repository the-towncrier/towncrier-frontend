import React from 'react';
import { PauseIcon, PlayIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { usePlayback } from '../../../hooks/usePlayback';

/** Narration with the transcript lighting up line by line. */
export function MediaTranscript({ story }: TemplateProps) {
  const m = story.media;
  const { playing, progress, toggle } = usePlayback(m.seconds);
  const line = Math.min(m.transcript.length - 1, Math.floor(progress * m.transcript.length));
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-24">
      <button type="button" onClick={toggle} className="inline-flex h-12 items-center gap-2 rounded-full bg-crier px-6 font-tight font-bold text-white">
        {playing ? <PauseIcon className="h-4 w-4" fill="currentColor" /> : <PlayIcon className="h-4 w-4" fill="currentColor" />} {playing ? 'Pause narration' : 'Play narration'}
      </button>
      <ol className="mt-10 max-w-4xl space-y-3">
        {m.transcript.map((l, i) =>
        <li key={l} className={`font-tight text-3xl font-bold leading-tight tracking-[-0.03em] transition-colors duration-200 md:text-5xl ${progress > 0 && i === line ? 'text-crier' : i < line && progress > 0 ? 'text-ink' : 'text-ink/20'}`}>
            {l}
          </li>
        )}
      </ol>
      <p className="mt-8 font-mono text-xs text-stone">{m.note}</p>
    </section>);

}