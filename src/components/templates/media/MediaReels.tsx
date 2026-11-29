import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { storySlides, useSlideshow } from '../kit/useSlideshow';
import { SlideControls } from '../kit/SlideControls';

/** Vertical story slides, like a phone story: tap left or right to move. */
export function MediaReels({ story }: TemplateProps) {
  const slides = storySlides(story);
  const s = useSlideshow(slides.length, 5000);
  const cur = slides[s.i];
  return (
    <section aria-roledescription="slideshow" aria-label={story.media.title} className="flex w-full flex-col items-center gap-6 bg-crier px-6 py-16 md:py-20">
      <div className="relative aspect-[9/16] w-full max-w-[340px] overflow-hidden rounded-[32px] bg-crierdeep">
        <img src={cur.image} alt={cur.alt} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-x-3 top-3 flex gap-1" aria-hidden>
          {slides.map((_, k) => <span key={k} className={`h-1 flex-1 rounded-full ${k <= s.i ? 'bg-white' : 'bg-white/35'}`} />)}
        </div>
        <button type="button" onClick={s.prev} aria-label="Previous slide" className="absolute inset-y-0 left-0 w-1/3" />
        <button type="button" onClick={s.next} aria-label="Next slide" className="absolute inset-y-0 right-0 w-1/3" />
        <div aria-live={s.playing ? 'off' : 'polite'} className="absolute inset-x-0 bottom-0 bg-crierdeep/90 p-5 text-white">
          <p className="font-tight text-xl font-bold leading-tight">{cur.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-white/85">{cur.text}</p>
        </div>
      </div>
      <SlideControls tone="dark" i={s.i} count={slides.length} playing={s.playing} onPrev={s.prev} onNext={s.next} onToggle={s.toggle} onGo={s.go} />
    </section>);

}