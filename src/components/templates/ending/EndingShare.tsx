import React, { useState } from 'react';
import { CheckIcon, LinkIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { SITE_URL } from '../../../lib/site';

/** A ready-made share card plus one-tap share targets. */
export function EndingShare({ story }: TemplateProps) {
  const origin = typeof window !== 'undefined' ? window.location.origin : SITE_URL;
  const shareUrl = `${origin}/story/${(story as any).slug || story.id}`;
  const [copied, setCopied] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const copy = (msg = 'Link copied to clipboard!') => {
    navigator.clipboard?.writeText(shareUrl).catch(() => undefined);
    setCopied(true);
    setToastMsg(msg);
    window.setTimeout(() => {
      setCopied(false);
      setToastMsg(null);
    }, 2200);
  };

  const shareTargets = [
    {
      name: 'WhatsApp',
      href: `https://api.whatsapp.com/send?text=${encodeURIComponent(`“${story.title}” — ${story.hook}\n\nRead on Towncrier: ${shareUrl}`)}`,
      target: '_blank',
    },
    {
      name: 'X (Twitter)',
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(`“${story.title}” on @Towncrier\n${story.hook}`)}&url=${encodeURIComponent(shareUrl)}`,
      target: '_blank',
    },
    {
      name: 'Email',
      href: `mailto:?subject=${encodeURIComponent(story.title)}&body=${encodeURIComponent(`Read “${story.title}” on Towncrier:\n\n${story.hook}\n\n${shareUrl}`)}`,
      target: '_self',
    },
    {
      name: 'Instagram',
      href: '#',
      onClick: (e: React.MouseEvent) => {
        e.preventDefault();
        copy('Link copied! Paste it in your Instagram bio or story sticker.');
      },
    },
  ];

  return (
    <section className="grid w-full items-center gap-12 bg-crierlight px-6 py-16 text-ink md:grid-cols-2 md:px-14 md:py-20">
      <div className="mx-auto aspect-[4/5] w-full max-w-[360px] overflow-hidden rounded-[24px] bg-crier p-6 text-white shadow-[0_30px_60px_rgba(31,60,136,0.3)]">
        <p className="font-tight text-xl font-extrabold tracking-[-0.06em]">towncrier</p>
        <img src={story.image} alt="" className="mt-4 h-[46%] w-full rounded-[16px] object-cover" />
        <p className="mt-4 font-anton text-4xl uppercase leading-[0.9]">Wait… what?</p>
        <p className="mt-2 text-sm text-white/80">{story.hook}</p>
      </div>
      <div>
        <h2 className="font-anton text-6xl uppercase leading-[0.88] text-crier md:text-8xl">Tell<br />someone.</h2>
        <p className="mt-4 max-w-sm text-lg text-stone">Good stories are meant to be passed on. That’s literally our name.</p>
        <div className="mt-8 flex flex-wrap gap-2">
          {shareTargets.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target={s.target}
              rel="noreferrer"
              onClick={s.onClick}
              className="rounded-full bg-white px-5 py-3 font-tight font-bold text-ink transition-colors hover:bg-crier hover:text-white"
            >
              {s.name}
            </a>
          ))}
          <button
            type="button"
            onClick={() => copy()}
            className="inline-flex items-center gap-2 rounded-full bg-crier px-5 py-3 font-tight font-bold text-white shadow"
          >
            {copied ? <CheckIcon className="h-4 w-4" /> : <LinkIcon className="h-4 w-4" />} {copied ? 'Copied' : 'Copy link'}
          </button>
        </div>
        {toastMsg && (
          <p className="mt-3 text-xs font-mono text-crier animate-in fade-in flex items-center justify-center gap-1.5">
            <CheckIcon className="h-3.5 w-3.5" />
            <span>{toastMsg}</span>
          </p>
        )}
      </div>
    </section>
  );

}