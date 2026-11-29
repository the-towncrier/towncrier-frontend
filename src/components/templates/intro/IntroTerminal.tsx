import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** The reader's prompt types out in a terminal, then the summary prints. */
export function IntroTerminal({ story }: TemplateProps) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? story.prompt.length : 0);
  useEffect(() => {
    if (reduce || n >= story.prompt.length) return;
    const id = window.setTimeout(() => setN((v) => v + 1), 35);
    return () => window.clearTimeout(id);
  }, [n, reduce, story.prompt.length]);
  const done = n >= story.prompt.length;
  return (
    <section className="w-full bg-crier px-6 py-16 md:px-14 md:py-20">
      <div className="mx-auto max-w-4xl rounded-[18px] bg-ink p-6 font-mono text-bone md:p-8">
        <p className="text-sm text-criersoft">ask-gangan</p>
        <p className="mt-4 text-lg"><span className="text-tc-sun">&gt; </span>{story.prompt.slice(0, n)}{!done && <span className="inline-block h-5 w-2 translate-y-1 bg-bone" aria-hidden />}</p>
        {done && <p className="mt-6 border-l-2 border-criersoft pl-4 font-sans text-lg leading-relaxed text-bone/90">{story.summary}</p>}
      </div>
    </section>);

}