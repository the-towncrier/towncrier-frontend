import React, { useState } from 'react';
import { CheckIcon, CopyIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** A quote card ready to share, with copy-to-clipboard. */
export function EndingQuoteCard({ story }: TemplateProps) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(`“${story.quote.text}” — ${story.quote.by} (via Towncrier)`).catch(() => undefined);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };
  return (
    <section className="grid w-full items-center gap-10 bg-crierlight px-6 py-16 md:grid-cols-2 md:px-14 md:py-20">
      <div className="mx-auto aspect-square w-full max-w-[400px] rounded-[24px] bg-crier p-8 text-white shadow-[0_30px_60px_rgba(31,60,136,0.35)]">
        <p className="font-anton text-7xl leading-none text-criersoft">“</p>
        <p className="font-serif text-2xl leading-snug">{story.quote.text}</p>
        <p className="mt-4 font-mono text-xs text-criersoft">{story.quote.by} · towncrier</p>
      </div>
      <div>
        <h2 className="font-anton text-6xl uppercase leading-[0.88] text-ink md:text-7xl">Take the best line with you</h2>
        <button type="button" onClick={copy} className="mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-ink px-7 font-tight font-bold text-white">{copied ? <CheckIcon className="h-5 w-5" /> : <CopyIcon className="h-5 w-5" />} {copied ? 'Copied' : 'Copy quote'}</button>
      </div>
    </section>);

}