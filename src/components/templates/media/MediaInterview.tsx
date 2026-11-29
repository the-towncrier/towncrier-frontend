import React from 'react';
import { PauseIcon, PlayIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { usePlayback } from '../../../hooks/usePlayback';
import { Gangan } from '../../mascot/Gangan';

/** An interview clip: Gangan asks, the story answers, bubbles appear in time. */
export function MediaInterview({ story }: TemplateProps) {
  const m = story.media;
  const n = m.transcript.length;
  const { playing, progress, toggle } = usePlayback(m.seconds);
  const shown = playing || progress > 0 ? Math.min(n, Math.floor(progress * n) + 1) : 0;
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:py-20">
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center gap-3">
          <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className="flex h-12 w-12 items-center justify-center rounded-full bg-crier text-white">{playing ? <PauseIcon className="h-5 w-5" /> : <PlayIcon className="ml-0.5 h-5 w-5" />}</button>
          <p className="font-tight font-bold text-ink">{m.title}</p>
        </div>
        <ul className="mt-6 min-h-[200px] space-y-3" aria-live="polite">
          {m.transcript.slice(0, shown).map((line, i) =>
          <li key={i} className={`flex items-end gap-2 ${i % 2 ? 'flex-row-reverse' : ''}`}>
              {i % 2 === 0 && <Gangan mood="listening" size={36} trackCursor={false} label="" />}
              <p className={`max-w-md rounded-[20px] px-4 py-3 ${i % 2 ? 'rounded-br-[6px] bg-crier text-white' : 'rounded-bl-[6px] bg-white text-ink'}`}>{line}</p>
            </li>
          )}
          {shown === 0 && <li className="text-stone">Press play to hear the conversation.</li>}
        </ul>
      </div>
    </section>);

}