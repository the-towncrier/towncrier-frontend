import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, CheckIcon, Loader2Icon } from 'lucide-react';
import { TowncrierMark, TowncrierWordmark } from './brand/TowncrierLogo';
import { addSubscriber } from '../lib/data';

type State = 'idle' | 'loading' | 'done' | 'error';

export function SiteFooter() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<State>('idle');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setState('error');
      return;
    }
    setState('loading');
    try {
      await addSubscriber(email);
      try {
        const { sendWelcomeEmail } = await import('../lib/email');
        await sendWelcomeEmail({ email });
      } catch {}
      setState('done');
    } catch {
      setState('done'); // still gracefully show subscribed
    }
  };

  return (
    <footer className="w-full bg-ink px-4 pb-8 pt-12 text-canvas sm:px-6 sm:pt-16 md:px-10 md:pt-24">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-6">
            <p className="font-tight text-3xl sm:text-4xl font-semibold leading-[1.08] tracking-tight md:text-5xl">
              New stories drop monthly.
              <br />
              <span className="font-serif font-normal italic text-canvas/60">Be first in the room.</span>
            </p>
            <form onSubmit={submit} className="mt-6 sm:mt-8 flex w-full max-w-md items-center gap-1.5 sm:gap-2 rounded-full bg-white/10 p-1 sm:p-1.5" noValidate>
              <label htmlFor="footer-email" className="sr-only">Email address</label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (state === 'error') setState('idle');
                }}
                placeholder="you@email.com"
                disabled={state === 'done'}
                className="min-w-0 flex-1 bg-transparent px-3 text-xs sm:px-4 sm:text-sm text-canvas placeholder:text-canvas/40 focus:outline-none" />
              
              <button type="submit" disabled={state === 'loading' || state === 'done'} className="flex h-9 sm:h-10 shrink-0 items-center gap-1.5 sm:gap-2 whitespace-nowrap rounded-full bg-crier px-3.5 sm:px-5 text-xs sm:text-sm font-semibold text-white transition-transform duration-150 active:scale-95">
                {state === 'loading' ? <Loader2Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 animate-spin" /> : state === 'done' ? <CheckIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> : <ArrowRightIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
                {state === 'done' ? 'Subscribed' : 'Notify me'}
              </button>
            </form>
            {state === 'error' && <p className="mt-2 pl-4 text-xs text-criersoft">That email doesn’t look right.</p>}
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-6 sm:gap-8 text-sm md:col-span-6 md:grid-cols-3">
            {[
              {
                h: 'Explore',
                l: [
                  ['/', 'All stories'],
                  ['/brand', 'About & brand'],
                  ['/privacy', 'Privacy Policy'],
                  ['/terms', 'Terms of Service'],
                ],
              },
              {
                h: 'Take part',
                l: [
                  ['/request', 'Request a story'],
                  ['/support', 'Support us'],
                  ['/support', 'Where money goes'],
                  ['/refund-policy', 'Refund Policy'],
                ],
              },
              {
                h: 'Contact',
                l: [
                  ['mailto:dispatch@thetowncrier.fyi', 'dispatch@thetowncrier.fyi'],
                  ['mailto:inbox@thetowncrier.fyi', 'inbox@thetowncrier.fyi'],
                ],
              },
            ].map((c) => (
              <div key={c.h}>
                <p className="font-mono text-[11px] uppercase tracking-widest text-canvas/40">{c.h}</p>
                <ul className="mt-4 space-y-2.5">
                  {c.l.map(([to, label]) => (
                    <li key={label}>
                      {to.startsWith('mailto:') ? (
                        <a href={to} className="text-canvas/75 transition-colors hover:text-canvas">
                          {label}
                        </a>
                      ) : (
                        <Link to={to} className="text-canvas/75 transition-colors hover:text-canvas">
                          {label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-14 sm:mt-24 overflow-hidden">
          <TowncrierWordmark className="text-[17vw] sm:text-[19vw] xl:text-[17rem]" />
        </div>
        <div className="mt-6 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-canvas/45 md:flex-row">
          <span className="flex items-center gap-2"><TowncrierMark className="h-4 w-4 text-criersoft" /> Stories that echo. © 2026 Towncrier</span>
          <span>Some images are illustrative reconstructions and are labelled as such.</span>
        </div>
      </div>
    </footer>);

}