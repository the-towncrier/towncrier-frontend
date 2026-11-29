import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { Gangan } from '../../mascot/Gangan';

/** A signed note from Gangan on how this story was made. */
export function IntroEditorsNote({ story }: TemplateProps) {
  return (
    <section className="w-full bg-canvas px-6 py-16 md:py-20">
      <div className="mx-auto max-w-2xl">
        <p className="font-mono text-xs text-crier">A note before you start</p>
        <p className="mt-4 font-serif text-2xl leading-relaxed text-ink">
          You asked me “{story.prompt}” So I dug through {story.sources.length} sources and found a story about {story.short}. {story.summary}
        </p>
        <div className="mt-8 flex items-center gap-4">
          <Gangan mood="happy" size={64} trackCursor={false} label="" />
          <div><p className="font-marker text-2xl text-crier">Gangan</p><p className="text-sm text-stone">Your town crier</p></div>
        </div>
      </div>
    </section>);

}