import React, { useState } from 'react';
import { CheckIcon, Share2Icon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { TowncrierMark } from '../../brand/TowncrierLogo';

/** The town crier's sign-off. Big, ceremonial, on brand. */
export function EndingHearYe({ story }: TemplateProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title: story.title, text: story.hook, url: shareUrl });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {}
  };

  return (
    <section className="flex w-full flex-col items-center bg-crier px-6 py-20 text-center text-white md:py-28">
      <TowncrierMark className="h-14 w-14 text-tc-sun" live rings={2} />
      <p className="mt-8 font-anton text-[18vw] uppercase leading-[0.85] md:text-[160px]">Hear ye.</p>
      <p className="mt-6 max-w-xl font-serif text-2xl italic text-criersoft">So ends the tale of {story.short}. Carry it to someone who hasn’t heard it.</p>
      <button
        type="button"
        onClick={handleShare}
        className="mt-10 inline-flex h-14 items-center gap-2.5 rounded-full bg-tc-sun px-8 font-tight text-lg font-bold text-ink transition-transform hover:scale-[1.03] active:scale-95"
      >
        {copied ? (
          <>
            <CheckIcon className="h-5 w-5" /> Link copied to pass on!
          </>
        ) : (
          <>
            <Share2Icon className="h-5 w-5" /> Pass it on
          </>
        )}
      </button>
    </section>
  );
}