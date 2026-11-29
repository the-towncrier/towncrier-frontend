import React from 'react';
import { ArrowUpIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { TowncrierWordmark } from '../../brand/TowncrierLogo';

/** A quiet close: brand, sources count, back to top. */
export function EndingMinimalFooter({ story }: TemplateProps) {
  return (
    <section className="w-full border-t border-hair bg-white px-6 py-10 text-ink md:px-14">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <TowncrierWordmark />
        <p className="text-sm text-stone">{story.sources.length} source{story.sources.length === 1 ? '' : 's'} · {story.readMinutes} min read · Made with AI Studio</p>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex h-10 items-center gap-2 rounded-full bg-crierlight px-4 text-sm font-bold text-crier"><ArrowUpIcon className="h-4 w-4" />Back to top</button>
      </div>
    </section>);

}