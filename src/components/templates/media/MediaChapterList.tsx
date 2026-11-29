import React from 'react';
import { PauseIcon, PlayIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { formatTime, usePlayback } from '../../../hooks/usePlayback';

/** Audio split into the story's chapters, each with its start time. */
export function MediaChapterList({ story }: TemplateProps) {
  const m = story.media;
  const n = story.chapters.length;
  const { playing, progress, toggle, seek } = usePlayback(m.seconds);
  const cur = Math.min(n - 1, Math.floor(progress * n));
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <div className="mx-auto max-w-3xl overflow-hidden rounded-[24px] bg-white">
        <div className="flex items-center gap-4 bg-crier p-5 text-white">
          <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-crier">{playing ? <PauseIcon className="h-5 w-5" /> : <PlayIcon className="ml-0.5 h-5 w-5" />}</button>
          <div className="flex-1"><p className="font-tight font-bold">{m.title}</p><div className="mt-2 h-1 rounded-full bg-white/20"><div className="h-full rounded-full bg-tc-sun" style={{ width: `${progress * 100}%` }} /></div></div>
        </div>
        <ol className="divide-y divide-hair">
          {story.chapters.map((c, i) =>
          <li key={c.title}>
              <button type="button" onClick={() => seek(i / n)} className={`flex w-full items-center gap-4 px-5 py-4 text-left transition-colors duration-150 ${i === cur ? 'bg-crierlight' : 'hover:bg-paperwhite'}`}>
                <span className="w-12 font-mono text-xs text-crier">{formatTime(i / n * m.seconds)}</span>
                <span className={`font-tight text-lg ${i === cur ? 'font-bold text-crier' : 'font-semibold text-ink'}`}>{c.title}</span>
              </button>
            </li>
          )}
        </ol>
      </div>
    </section>);

}