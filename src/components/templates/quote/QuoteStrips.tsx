import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** The quote cut into paper strips, slightly askew. Collage energy. */
export function QuoteStrips({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const q = story.quote;
  const words = q.text.split(' ');
  const per = Math.ceil(words.length / 4);
  const strips = Array.from({ length: Math.ceil(words.length / per) }, (_, i) => words.slice(i * per, (i + 1) * per).join(' '));
  const tilt = [-1.5, 1, -0.5, 1.5, -1];
  return (
    <figure className="w-full bg-canvas px-6 py-16 md:px-14 md:py-24">
      <blockquote className="flex flex-col items-start gap-3">
        {strips.map((s, i) =>
        <span
          key={i}
          className={`inline-block px-4 py-2 font-tight text-2xl font-extrabold tracking-[-0.03em] shadow-[0_6px_14px_rgba(15,19,28,0.12)] md:text-4xl ${i === 1 ? `${a.bg} ${a.on}` : i % 2 ? 'bg-ink text-bone' : 'bg-white text-ink'}`}
          style={{ transform: `rotate(${tilt[i % tilt.length]}deg)`, marginLeft: `${i % 3 * 4}%` }}>
          
            {s}
          </span>
        )}
      </blockquote>
      <figcaption className="mt-10 font-marker text-xl text-ink/70">— {q.by}, {q.note}</figcaption>
    </figure>);

}