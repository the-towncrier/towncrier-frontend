import { useEffect, useState } from 'react';
import { AiStory } from '../../../types/aiStory';

export interface Slide {
  image: string;
  alt: string;
  title: string;
  text: string;
}

/** Story chapters paired with photos: the content for every "video" slideshow. */
export function storySlides(story: AiStory): Slide[] {
  const photos = story.photos?.length ? story.photos : [{ src: story.image, caption: story.title }];
  const chapters = story.chapters?.length ? story.chapters : [{ title: story.title, body: story.summary || story.hook || '' }];
  return chapters.map((c, i) => {
    const p = photos[i % photos.length] || photos[0] || { src: story.image, caption: story.title };
    return { image: p.src || story.image, alt: p.caption || c.title, title: c.title, text: c.body };
  });
}

/** Slide index with optional auto-advance. Auto-advance is off until the reader presses play. */
export function useSlideshow(count: number, interval = 6000) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing || count < 2) return;
    const id = window.setTimeout(() => setI((v) => (v + 1) % count), interval);
    return () => window.clearTimeout(id);
  }, [playing, i, count, interval]);

  return {
    i,
    playing,
    toggle: () => setPlaying((p) => !p),
    next: () => setI((v) => (v + 1) % count),
    prev: () => setI((v) => (v - 1 + count) % count),
    go: (k: number) => setI(k)
  };
}