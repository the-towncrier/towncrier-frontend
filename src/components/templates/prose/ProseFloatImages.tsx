import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Images float left and right inside the text, magazine-style. */
export function ProseFloatImages({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:py-20">
      <div className="mx-auto max-w-3xl text-lg leading-[1.75]">
        {story.body.map((p, i) => {
          const ph = story.photos[i % story.photos.length];
          return (
            <div key={i} className="mb-5 after:block after:clear-both after:content-['']">
              {i % 2 === 0 && ph &&
              <figure className={`mb-3 w-full md:w-[46%] ${i % 4 === 0 ? 'md:float-right md:ml-6' : 'md:float-left md:mr-6'}`}>
                  <img src={ph.src} alt={ph.caption} className="h-[220px] w-full rounded-[16px] object-cover" />
                  <figcaption className="mt-1 text-xs text-stone">{ph.caption}</figcaption>
                </figure>
              }
              <p>{p}</p>
            </div>);

        })}
      </div>
    </section>);

}