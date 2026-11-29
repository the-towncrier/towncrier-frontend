import React, { useState } from 'react';
import { CheckIcon, CopyIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

type Style = 'APA' | 'MLA' | 'Plain';

/** How to cite this story, with one-tap copy. For students. */
export function EndingCite({ story }: TemplateProps) {
  const [style, setStyle] = useState<Style>('APA');
  const [copied, setCopied] = useState(false);
  const year = new Date().getFullYear();
  const text: Record<Style, string> = {
    APA: `Towncrier. (${year}). ${story.title}. Towncrier AI Studio.`,
    MLA: `“${story.title}.” Towncrier AI Studio, ${year}.`,
    Plain: `${story.title} — Towncrier, ${year}`
  };
  const copy = async () => {
    try {await navigator.clipboard.writeText(text[style]);setCopied(true);setTimeout(() => setCopied(false), 1500);} catch {setCopied(false);}
  };
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:py-20">
      <div className="mx-auto max-w-2xl">
        <h2 className="font-tight text-3xl font-extrabold tracking-[-0.04em]">Cite this story</h2>
        <div role="radiogroup" aria-label="Citation style" className="mt-5 inline-flex rounded-full bg-crierlight p-1">
          {(Object.keys(text) as Style[]).map((s) => <button key={s} type="button" role="radio" aria-checked={style === s} onClick={() => setStyle(s)} className={`h-9 rounded-full px-4 text-sm font-bold transition-colors duration-150 ${style === s ? 'bg-crier text-white' : 'text-crier'}`}>{s}</button>)}
        </div>
        <div className="mt-4 flex items-start gap-3 rounded-[18px] border border-hair p-5">
          <p className="flex-1 font-mono text-sm leading-relaxed">{text[style]}</p>
          <button type="button" onClick={copy} aria-label="Copy citation" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-crier text-white">{copied ? <CheckIcon className="h-4 w-4" /> : <CopyIcon className="h-4 w-4" />}</button>
        </div>
        <p className="mt-2 h-5 text-sm text-crier" aria-live="polite">{copied ? 'Copied' : ''}</p>
      </div>
    </section>);

}