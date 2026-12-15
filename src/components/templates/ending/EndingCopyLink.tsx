import React, { useState } from 'react';
import { CheckIcon, LinkIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { SITE_URL } from '../../../lib/site';

/** The story's link, ready to copy. Nothing else. */
export function EndingCopyLink({ story }: TemplateProps) {
  const origin = typeof window !== 'undefined' ? window.location.origin.replace(/^https?:\/\//, '') : SITE_URL.replace(/^https?:\/\//, '');
  const displayUrl = `${origin}/story/${(story as any).slug || story.id}`;
  const fullUrl = `https://${displayUrl}`;
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return (
    <section className="w-full bg-white px-6 py-16 text-center text-ink md:py-20">
      <h2 className="font-tight text-3xl font-extrabold tracking-[-0.04em]">Send it to someone</h2>
      <div className="mx-auto mt-6 flex max-w-lg items-center gap-2 rounded-full bg-crierlight p-2 pl-5">
        <LinkIcon className="h-4 w-4 shrink-0 text-crier" />
        <span className="min-w-0 flex-1 truncate text-left font-mono text-sm">{displayUrl}</span>
        <button type="button" onClick={copy} className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-crier px-5 font-tight font-bold text-white shadow">
          {copied ? <><CheckIcon className="h-4 w-4" />Copied</> : 'Copy link'}
        </button>
      </div>
    </section>
  );
}