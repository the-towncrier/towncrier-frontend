import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { storySlides, useSlideshow } from '../kit/useSlideshow';
import { SlideControls } from '../kit/SlideControls';

/** Documentary slides: wide picture, chapter thumbnails to jump, the words in a side column. */
export function MediaDocumentary({ story }: TemplateProps) {
  const slides = storySlides(story);
  const s = useSlideshow(slides.length);
  const cur = slides[s.i];
  return (
    <section aria-roledescription="slideshow" aria-label={story.media.title} className="w-full bg-crierdeep px-6 py-16 text-white md:px-14 md:py-20">
      <div className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-8">
          <div className="relative aspect-video overflow-hidden rounded-[20px] bg-crier">
            <img src={cur.image} alt={cur.alt} className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {slides.map((sl, k) =>
            <button key={k} type="button" onClick={() => s.go(k)} aria-label={`Chapter ${k + 1}: ${sl.title}`} aria-current={k === s.i ? 'true' : undefined} className={`relative h-16 w-28 shrink-0 overflow-hidden rounded-[10px] ring-2 transition-[box-shadow] duration-150 ${k === s.i ? 'ring-white' : 'ring-transparent'}`}>
                <img src={sl.image} alt="" className={`h-full w-full object-cover ${k === s.i ? '' : 'opacity-60'}`} />
              </button>
            )}
          </div>
        </div>
        <div className="flex flex-col md:col-span-4">
          <div aria-live={s.playing ? 'off' : 'polite'} className="flex-1">
            <p className="font-mono text-xs text-criersoft">Chapter {s.i + 1}</p>
            <h3 className="mt-2 font-tight text-3xl font-extrabold leading-tight tracking-[-0.04em]">{cur.title}</h3>
            <p className="mt-4 leading-relaxed text-white/85">{cur.text}</p>
          </div>
          <div className="mt-8"><SlideControls tone="dark" i={s.i} count={slides.length} playing={s.playing} onPrev={s.prev} onNext={s.next} onToggle={s.toggle} onGo={s.go} /></div>
        </div>
      </div>
    </section>);

}