import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Paragraph cards that stack on top of each other as you scroll. */
export function ProseCardStack({ story }: TemplateProps) {
  const tones = ['bg-white', 'bg-crierlight', 'bg-canvas'];
  return (
    <section className="w-full bg-crier px-6 py-16 md:py-20">
      <div className="mx-auto max-w-2xl">
        {story.body.map((p, i) =>
        <article key={i} className={`sticky mb-6 rounded-[28px] p-8 text-ink shadow-[0_-12px_30px_rgba(0,0,0,0.2)] ${tones[i % tones.length]}`} style={{ top: 24 + i * 14 }}>
            <p className="font-mono text-xs text-crier">{String(i + 1).padStart(2, '0')} / {String(story.body.length).padStart(2, '0')}</p>
            <p className="mt-3 text-xl leading-relaxed">{p}</p>
          </article>
        )}
      </div>
    </section>);

}