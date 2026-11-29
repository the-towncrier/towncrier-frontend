import React, { useEffect, useState } from 'react';
import { ArrowRightIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

const SECONDS = 8;

/** Full-bleed next story with a cancellable countdown. */
export function EndingAutoNext({ story }: TemplateProps) {
  const next = story.related[0];
  const [left, setLeft] = useState(SECONDS);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || left <= 0) return;
    const id = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(id);
  }, [left, paused]);
  return (
    <section className="relative h-[520px] w-full overflow-hidden bg-crierdeep text-white">
      <img src={next.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-crierdeep/60" />
      <div className="relative flex h-full flex-col justify-end p-6 md:p-14">
        <p className="font-mono text-xs text-tc-sun">{paused ? 'Up next' : left > 0 ? `Up next in ${left}s` : 'Opening…'}</p>
        <h2 className="mt-2 max-w-3xl font-anton text-5xl uppercase leading-[0.95] md:text-7xl">{next.title}</h2>
        <p className="mt-2 text-criersoft">{next.kicker}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              window.location.href = '/stories';
            }}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-tc-sun px-6 font-tight font-bold text-ink transition-transform hover:scale-[1.02] active:scale-95"
          >
            Read now<ArrowRightIcon className="h-4 w-4" />
          </button>
          {!paused && <button type="button" onClick={() => setPaused(true)} className="h-12 rounded-full bg-white/15 px-6 font-tight font-bold hover:bg-white/25">Cancel</button>}
        </div>
      </div>
      <span className="absolute bottom-0 left-0 h-1 bg-tc-sun transition-[width] duration-1000 ease-linear" style={{ width: paused ? '0%' : `${(SECONDS - left) / SECONDS * 100}%` }} />
    </section>);

}