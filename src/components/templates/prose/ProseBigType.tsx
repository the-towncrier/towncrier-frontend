import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** One paragraph per screen, set large. For slow, dramatic reading. */
export function ProseBigType({ story }: TemplateProps) {
  return (
    <section className="w-full bg-ink text-bone">
      {story.body.map((p, i) =>
      <div key={i} className="flex min-h-[420px] items-center border-b border-line px-6 py-16 md:px-14">
          <p className="max-w-5xl font-serif text-3xl leading-[1.3] md:text-5xl">
            <span className="mr-4 font-mono text-sm align-top text-criersoft">{String(i + 1).padStart(2, '0')}</span>
            {p}
          </p>
        </div>
      )}
    </section>);

}