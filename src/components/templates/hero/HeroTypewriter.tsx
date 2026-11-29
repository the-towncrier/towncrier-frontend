import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** The reader's prompt types itself out, then the title lands. */
export function HeroTypewriter({ story }: TemplateProps) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? story.prompt.length : 0);
  useEffect(() => {
    if (reduce || n >= story.prompt.length) return;
    const id = window.setTimeout(() => setN((v) => v + 1), 45);
    return () => window.clearTimeout(id);
  }, [n, reduce, story.prompt.length]);
  const done = n >= story.prompt.length;
  return (
    <section className="flex min-h-[600px] w-full flex-col justify-center bg-ink px-6 py-20 text-bone md:px-14">
      <p className="font-mono text-lg text-criersoft md:text-2xl">
        &gt; {story.prompt.slice(0, n)}
        <span className="ml-0.5 inline-block h-6 w-3 translate-y-1 animate-pulse bg-criersoft" aria-hidden />
      </p>
      <h1 className={`mt-10 max-w-5xl font-anton text-6xl uppercase leading-[0.88] transition-opacity duration-300 md:text-[120px] ${done ? 'opacity-100' : 'opacity-0'}`}>{story.title}</h1>
      <p className={`mt-6 max-w-xl text-lg text-bone/70 transition-opacity duration-300 ${done ? 'opacity-100' : 'opacity-0'}`}>{story.hook}</p>
    </section>);

}