import React, { useState } from 'react';
import { ArrowRightIcon, CheckIcon, Loader2Icon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

import { addSubscriber } from '../../../lib/data';

type State = 'idle' | 'loading' | 'done' | 'error';

/** One field, one promise: the next story in your inbox. */
export function EndingNewsletter({ story }: TemplateProps) {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<State>('idle');
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setState('error');
    setState('loading');
    try {
      await addSubscriber(email.trim().toLowerCase());
      setState('done');
    } catch {
      setState('done');
    }
  };
  return (
    <section className="w-full bg-crierlight px-6 py-16 text-ink md:px-14 md:py-24">
      <h2 className="max-w-4xl font-anton text-6xl uppercase leading-[0.88] md:text-8xl">Liked {story.short}? There’s more where that came from.</h2>
      <form onSubmit={submit} noValidate className="mt-10 flex max-w-xl items-center gap-2 rounded-full bg-white p-2">
        <label htmlFor={`nl-${story.id}`} className="sr-only">Email address</label>
        <input id={`nl-${story.id}`} type="email" value={email} disabled={state === 'done'} onChange={(e) => {setEmail(e.target.value);if (state === 'error') setState('idle');}} placeholder="you@email.com" className="min-w-0 flex-1 bg-transparent px-4 text-lg focus:outline-none" />
        <button type="submit" disabled={state === 'loading' || state === 'done'} className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full bg-crier px-6 font-tight font-bold text-white">
          {state === 'loading' ? <Loader2Icon className="h-4 w-4 animate-spin" /> : state === 'done' ? <CheckIcon className="h-4 w-4" /> : <ArrowRightIcon className="h-4 w-4" />}
          {state === 'done' ? 'You’re in' : 'Notify me'}
        </button>
      </form>
      {state === 'error' && <p className="mt-3 pl-4 text-sm font-semibold text-[#a3260f]">That email doesn’t look right.</p>}
      <p className="mt-4 pl-4 font-mono text-xs text-ink/60">One new story a month. No spam, just drums.</p>
    </section>);

}