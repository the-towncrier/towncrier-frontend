import React, { useEffect, useState } from 'react';
import { PauseIcon, PlayIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { cancelSpeech, claimSpeech, releaseSpeech, speakText, speechSupported, SpeechOwner } from '../../../utils/speech';

/** The story as an album: each chapter is a track, read aloud when you press it. */
export function MediaPlaylist({ story }: TemplateProps) {
  const [current, setCurrent] = useState<number | null>(null);
  const [owner] = useState<SpeechOwner>(() => ({ stop: () => undefined }));
  owner.stop = () => setCurrent(null);
  const supported = speechSupported();

  useEffect(() => () => releaseSpeech(owner), [owner]);

  const play = (i: number) => {
    if (current === i) {
      cancelSpeech();
      releaseSpeech(owner);
      setCurrent(null);
      return;
    }
    claimSpeech(owner);
    cancelSpeech();
    setCurrent(i);
    const c = story.chapters[i];
    speakText(`${c.title}. ${c.body}`, { onEnd: () => setCurrent((v) => v === i ? null : v) });
  };

  return (
    <section className="grid w-full gap-10 bg-white px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <div className="md:col-span-4">
        <img src={story.image} alt="" className="aspect-square w-full rounded-[20px] object-cover shadow-[0_24px_50px_rgba(31,60,136,0.25)]" />
        <p className="mt-5 font-mono text-xs text-crier">Album · {story.year}</p>
        <p className="font-tight text-3xl font-extrabold tracking-[-0.04em]">{story.title}</p>
      </div>
      <ol className="md:col-span-8">
        {story.chapters.map((c, i) => {
          const on = current === i;
          return (
            <li key={c.title}>
              <button type="button" onClick={() => play(i)} disabled={!supported} aria-pressed={on} className={`grid w-full grid-cols-[40px_1fr] items-start gap-4 rounded-[14px] px-3 py-4 text-left transition-colors duration-150 ${on ? 'bg-crierlight' : 'hover:bg-paperwhite'}`}>
                <span className="flex h-6 items-center justify-center text-crier">{on ? <PauseIcon className="h-5 w-5" fill="currentColor" /> : <span className="font-mono text-sm">{i + 1}</span>}</span>
                <span><span className={`block font-tight text-lg font-bold ${on ? 'text-crier' : ''}`}>{c.title}</span><span className="block text-sm leading-relaxed text-ink/75">{c.body}</span></span>
              </button>
            </li>);

        })}
      </ol>
      <p className="font-mono text-[11px] text-stone md:col-span-12"><PlayIcon className="mr-1 inline h-3 w-3" /> {supported ? 'Tap a track to hear it read aloud by your device.' : 'Read-aloud isn’t available in this browser; the text is all here.'}</p>
    </section>);

}