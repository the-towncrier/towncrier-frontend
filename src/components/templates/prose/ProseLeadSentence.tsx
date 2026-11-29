import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

function split(p: string) {
  const m = p.match(/^(.+?[.!?])\s(.*)$/);
  return m ? [m[1], m[2]] : [p, ''];
}

/** The first sentence of each paragraph leads in bold; skimmers get the story. */
export function ProseLeadSentence({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierlight px-6 py-16 text-ink md:py-24">
      <div className="mx-auto max-w-[720px] space-y-7">
        {story.body.map((p, i) => {
          const [lead, rest] = split(p);
          return (
            <p key={i} className="text-[19px] leading-[1.75] text-ink/75">
              <span className="font-tight text-[21px] font-bold text-crier">{lead}</span> {rest}
            </p>);

        })}
      </div>
    </section>);

}