import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Text and pictures interleaved: a photo breaks every other paragraph. */
export function ProseWithImages({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:py-24">
      <div className="mx-auto max-w-[720px] space-y-8">
        {story.body.map((p, i) =>
        <React.Fragment key={i}>
            <p className="text-[19px] leading-[1.75] text-ink/85">{p}</p>
            {i % 2 === 0 && story.photos[i] &&
          <figure className="md:-mx-24">
                <img src={story.photos[i].src} alt={story.photos[i].caption} className="h-[340px] w-full rounded-[20px] object-cover md:h-[420px]" />
                <figcaption className="mt-2 font-mono text-xs text-stone">{story.photos[i].caption}</figcaption>
              </figure>
          }
          </React.Fragment>
        )}
      </div>
    </section>);

}