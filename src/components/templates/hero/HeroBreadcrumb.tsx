import React from 'react';
import { ChevronRightIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** A topic trail above the title shows where the story sits; image below. */
export function HeroBreadcrumb({ story }: TemplateProps) {
  const crumbs = ['Stories', story.kicker, story.place];
  return (
    <section className="w-full bg-white px-6 py-12 text-ink md:px-14 md:py-16">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1 text-sm text-stone">
          {crumbs.map((c, i) =>
          <li key={c + i} className="flex items-center gap-1">
              {i > 0 && <ChevronRightIcon className="h-4 w-4" aria-hidden />}
              <span className={i === crumbs.length - 1 ? 'font-semibold text-crier' : ''}>{c}</span>
            </li>
          )}
        </ol>
      </nav>
      <h1 className="mt-6 max-w-5xl font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-7xl">{story.title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/75">{story.hook}</p>
      <img src={story.image} alt={story.imageAlt} className="mt-10 aspect-[21/9] w-full rounded-[24px] object-cover" />
    </section>);

}