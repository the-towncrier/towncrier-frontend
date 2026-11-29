import React, { useState } from 'react';
import { BookmarkIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** A ribbon bookmark hangs on the quote; tap to save it. */
export function QuoteBookmark({ story }: TemplateProps) {
  const q = story.quote;
  const [saved, setSaved] = useState(false);
  return (
    <section className="w-full bg-paperwhite px-6 py-16 md:py-20">
      <div className="relative mx-auto max-w-3xl rounded-[24px] bg-white p-10 pr-20 shadow-[0_20px_40px_rgba(31,60,136,0.1)]">
        <button type="button" onClick={() => setSaved((s) => !s)} aria-pressed={saved} aria-label={saved ? 'Remove saved quote' : 'Save quote'} className={`absolute right-8 top-0 flex h-20 w-10 items-end justify-center pb-4 transition-colors duration-150 [clip-path:polygon(0_0,100%_0,100%_100%,50%_82%,0_100%)] ${saved ? 'bg-tc-sun text-ink' : 'bg-crier text-white'}`}>
          <BookmarkIcon className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} />
        </button>
        <p className="font-serif text-3xl leading-snug text-ink">“{q.text}”</p>
        <p className="mt-4 text-stone">{q.by}</p>
        <p className="mt-3 h-5 font-mono text-xs text-crier">{saved ? 'Saved to your quotes' : ''}</p>
      </div>
    </section>);

}