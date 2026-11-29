import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';
import { storySlides, useSlideshow } from '../kit/useSlideshow';
import { SlideControls } from '../kit/SlideControls';

/** Widescreen slides with the words set like subtitles beneath. */
export function MediaCinema({ story }: TemplateProps) {
  const slides = storySlides(story);
  const s = useSlideshow(slides.length);
  const cur = slides[s.i];
  const videoUrl = story.videoUrl || story.media?.videoUrl;

  return (
    <section aria-roledescription="slideshow" aria-label={story.media.title} className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <p className="text-center font-mono text-xs text-criersoft">{story.media.title}</p>
      <div className="relative mx-auto mt-6 aspect-[21/9] w-full max-w-6xl overflow-hidden rounded-[12px] bg-char">
        {videoUrl ? (
          videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be') ? (
            <iframe
              src={videoUrl.replace('watch?v=', 'embed/').replace('youtu.be/', 'www.youtube.com/embed/')}
              title={story.media.title}
              className="absolute inset-0 h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video
              src={videoUrl}
              controls
              playsInline
              poster={story.image}
              className="absolute inset-0 h-full w-full object-cover"
            />
          )
        ) : (
          <AnimatePresence initial={false}>
            <motion.img key={s.i} src={cur.image} alt={cur.alt} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: EASE_OUT }} className="absolute inset-0 h-full w-full object-cover" />
          </AnimatePresence>
        )}
      </div>
      <div aria-live={s.playing ? 'off' : 'polite'} className="mx-auto mt-8 max-w-3xl text-center">
        <h3 className="font-serif text-3xl italic md:text-4xl">{cur.title}</h3>
        <p className="mt-3 text-lg leading-relaxed text-bone/80">{cur.text}</p>
      </div>
      <div className="mt-8 flex justify-center"><SlideControls tone="dark" i={s.i} count={slides.length} playing={s.playing} onPrev={s.prev} onNext={s.next} onToggle={s.toggle} onGo={s.go} /></div>
    </section>);

}