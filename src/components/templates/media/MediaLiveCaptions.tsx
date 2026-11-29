import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { storySlides, useSlideshow } from '../kit/useSlideshow';
import { SlideControls } from '../kit/SlideControls';

/** Captioned slides: the words sit on a caption bar across each picture. */
export function MediaLiveCaptions({ story }: TemplateProps) {
  const slides = storySlides(story);
  const s = useSlideshow(slides.length);
  const cur = slides[s.i];
  return (
    <section aria-roledescription="slideshow" aria-label={story.media.title} className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <div className="relative aspect-video w-full overflow-hidden rounded-[24px] bg-criersoft">
        <img src={cur.image} alt={cur.alt} className="absolute inset-0 h-full w-full object-cover" />
        <span className="absolute left-5 top-5 rounded-full bg-crier px-3 py-1 font-tight text-sm font-bold text-white">{cur.title}</span>
        <p aria-live={s.playing ? 'off' : 'polite'} className="absolute inset-x-4 bottom-5 mx-auto w-fit max-w-3xl rounded-[10px] bg-ink/85 px-4 py-2 text-center text-base leading-snug text-white md:text-lg">{cur.text}</p>
      </div>
      <div className="mt-6"><SlideControls i={s.i} count={slides.length} playing={s.playing} onPrev={s.prev} onNext={s.next} onToggle={s.toggle} onGo={s.go} /></div>
    </section>);

}