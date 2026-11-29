import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Two columns: what happened, and why it still matters. */
export function IntroWhyItMatters({ story }: TemplateProps) {
  const why = story.legacy[0];
  return (
    <section className="grid w-full md:grid-cols-2">
      <div className="bg-white px-6 py-14 text-ink md:px-12">
        <p className="font-mono text-xs text-crier">What happened</p>
        <p className="mt-4 text-xl leading-relaxed">{story.summary}</p>
      </div>
      <div className="bg-crier px-6 py-14 text-white md:px-12">
        <p className="font-mono text-xs text-tc-sun">Why it matters</p>
        <p className="mt-4 font-tight text-3xl font-bold leading-tight tracking-[-0.03em]">{why?.title ?? story.hook}</p>
        {why && <p className="mt-3 text-white/80">{why.body}</p>}
      </div>
    </section>);

}