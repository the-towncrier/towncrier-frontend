import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { storySlides, useSlideshow } from '../kit/useSlideshow';
import { SlideControls } from '../kit/SlideControls';

/** News-bulletin slides: picture with a lower-third headline, the words below it. */
export function MediaBroadcast({ story }: TemplateProps) {
  const slides = storySlides(story);
  const s = useSlideshow(slides.length);
  const cur = slides[s.i];
  return (
    <section aria-roledescription="slideshow" aria-label={story.media.title} className="w-full bg-ink px-6 py-16 md:px-14 md:py-20">
      <div className="overflow-hidden rounded-[20px] bg-white">
        <div className="relative aspect-video w-full bg-crierlight">
          <img src={cur.image} alt={cur.alt} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute bottom-6 left-0 max-w-[85%]">
            <p className="bg-crier px-5 py-3 font-tight text-xl font-extrabold uppercase tracking-tight text-white md:text-2xl">{cur.title}</p>
            <p className="w-fit bg-white px-5 py-1.5 font-mono text-xs text-crier">{story.place} · {story.period}</p>
          </div>
        </div>
        <div className="grid gap-6 p-6 text-ink md:grid-cols-12 md:p-8">
          <p aria-live={s.playing ? 'off' : 'polite'} className="text-lg leading-relaxed md:col-span-8">{cur.text}</p>
          <div className="md:col-span-4 md:justify-self-end"><SlideControls i={s.i} count={slides.length} playing={s.playing} onPrev={s.prev} onNext={s.next} onToggle={s.toggle} onGo={s.go} /></div>
        </div>
      </div>
    </section>);

}