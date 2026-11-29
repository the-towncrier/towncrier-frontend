import React, { useEffect, useState } from 'react';
import { PauseIcon, Volume2Icon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { cancelSpeech, claimSpeech, releaseSpeech, speakText, speechSupported, SpeechOwner } from '../../../utils/speech';

/** Title with a "Listen" button that reads the title and hook aloud with the device voice. */
export function HeroListen({ story }: TemplateProps) {
  const [on, setOn] = useState(false);
  const [owner] = useState<SpeechOwner>(() => ({ stop: () => undefined }));
  owner.stop = () => setOn(false);
  useEffect(() => () => releaseSpeech(owner), [owner]);
  const toggle = () => {
    if (on) {cancelSpeech();releaseSpeech(owner);setOn(false);return;}
    claimSpeech(owner);
    cancelSpeech();
    setOn(true);
    speakText(`${story.title}. ${story.hook}`, { onEnd: () => setOn(false) });
  };
  return (
    <section className="grid w-full items-center gap-10 bg-crierdeep px-6 py-14 text-white md:grid-cols-12 md:px-14 md:py-20">
      <div className="md:col-span-7">
        <p className="font-mono text-xs text-criersoft">{story.kicker}</p>
        <h1 className="mt-4 font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-7xl">{story.title}</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{story.hook}</p>
        {speechSupported() &&
        <button type="button" onClick={toggle} className="mt-8 inline-flex h-14 items-center gap-3 rounded-full bg-white px-7 font-tight font-bold text-crier transition-colors duration-150 hover:bg-crierlight">
            {on ? <PauseIcon className="h-5 w-5" /> : <Volume2Icon className="h-5 w-5" />}{on ? 'Stop' : 'Listen'}
          </button>
        }
      </div>
      <img src={story.image} alt={story.imageAlt} className="aspect-square w-full rounded-full object-cover md:col-span-5" />
    </section>);

}