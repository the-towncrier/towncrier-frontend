import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpIcon, ArrowUpRightIcon, Loader2Icon, SparklesIcon } from 'lucide-react';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { Gangan } from '../components/mascot/Gangan';
import { TalkingGangan } from '../components/mascot/TalkingGangan';
import { ganganSiteLines } from '../data/ganganLines';
import { RequestPayment } from '../components/request/RequestPayment';
import { REQUEST_MIN_FEE, requestPrompts, requestTypes } from '../data/requests';
import { StoryRequest } from '../types/story';
import { addStoryRequest, getStoryRequests } from '../lib/data';
import { useAuth } from '../contexts/AuthContext';
import { sendStoryRequestConfirmationEmail } from '../lib/email';
import { SEOHead } from '../components/SEOHead';

type State = 'idle' | 'sending' | 'pay' | 'sent';

const STEPS = ['Your story', 'Research fee', 'Done'];

interface RequestStoryProps {
  paymentOutcome?: 'success' | 'error';
}

export function RequestStory({ paymentOutcome = 'success' }: RequestStoryProps) {
  const { user } = useAuth();
  const location = useLocation();
  const [text, setText] = useState('');
  const [why, setWhy] = useState('');
  const [type, setType] = useState(requestTypes[0]);
  const [email, setEmail] = useState(user?.email || '');
  const [error, setError] = useState('');
  const [state, setState] = useState<State>('idle');
  const [queue, setQueue] = useState<StoryRequest[]>([]);
  const [voted, setVoted] = useState<Set<string>>(new Set());
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [ph, setPh] = useState(0);
  const [receipt, setReceipt] = useState<{amount: number;ref: string;} | null>(null);

  useEffect(() => {
    if (user?.email && !email) {
      setEmail(user.email);
    }
  }, [user?.email]);

  useEffect(() => {
    if (queue.length > 0 && location.hash) {
      const targetId = location.hash.replace('#request-', '').replace('#', '');
      setHighlightedId(targetId);
      const el = document.getElementById(`request-${targetId}`);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 150);
      }
    }
  }, [queue, location.hash]);

  useEffect(() => {
    async function loadLiveRequests() {
      try {
        const records = await getStoryRequests();
        const mapped: StoryRequest[] = records.map((r) => ({
          id: r.id,
          text: r.topic,
          votes: r.votes || 1,
          status: r.status === 'In Research' ? 'In production' : r.status,
          type: r.category || 'General',
        }));
        setQueue(mapped);
      } catch (err) {
        console.error('Failed to load story requests:', err);
      }
    }
    loadLiveRequests();
  }, []);

  useEffect(() => {
    if (text) return;
    const id = window.setInterval(() => setPh((p) => (p + 1) % requestPrompts.length), 3200);
    return () => clearInterval(id);
  }, [text]);

  const sorted = useMemo(() => [...queue].sort((a, b) => b.votes - a.votes), [queue]);

  const vote = (id: string) => {
    const has = voted.has(id);
    setVoted((v) => {
      const n = new Set(v);
      if (has) n.delete(id);else
      n.add(id);
      return n;
    });
    setQueue((q) => q.map((r) => r.id === id ? { ...r, votes: r.votes + (has ? -1 : 1) } : r));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (text.trim().length < 10) {
      setError('Give us a little more: at least a sentence.');
      return;
    }
    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
      setError('That email doesn’t look right.');
      return;
    }
    setError('');
    setState('pay');
  };

  const closePayment = useCallback(() => setState('idle'), []);

  const onPaid = async (amount: number, ref: string) => {
    const id = `u-${Date.now()}`;
    setQueue((q) => [...q, { id, text: text.trim(), votes: 1, status: 'Requested', type }]);
    setVoted((v) => new Set(v).add(id));
    setReceipt({ amount, ref });
    setState('sent');

    const targetEmail = email.trim() || user?.email || '';

    try {
      await addStoryRequest({
        topic: text.trim(),
        why: why.trim(),
        category: type,
        email: targetEmail,
        votes: 1,
        fee_amount: amount,
        payment_ref: ref,
      });

      if (targetEmail) {
        sendStoryRequestConfirmationEmail({
          email: targetEmail,
          name: user?.name || targetEmail.split('@')[0],
          requestText: text.trim(),
          category: type,
          requestId: id.toUpperCase().slice(-6),
        }).catch((err) => console.warn('Failed to send story request confirmation:', err));
      }
    } catch (e) {
      console.error('Failed to save story request:', e);
    }
  };

  const reset = () => {
    setText('');
    setWhy('');
    setEmail('');
    setReceipt(null);
    setState('idle');
  };

  const stepIdx = state === 'sent' ? 2 : state === 'pay' ? 1 : 0;

  const mood = state === 'sent' ? 'excited' : error ? 'surprised' : text ? 'listening' : 'curious';

  return (
    <div className="min-h-screen w-full bg-ink">
      <SEOHead
        title="Request a Story · What Should We Tell Next?"
        description="Ask for the untold African, Nigerian, or global story nobody has researched yet. Help fund the research to bring it to life."
      />
      <SiteHeader />
      <main className="px-0 pb-0 pt-20 sm:px-3 sm:pb-3 sm:pt-24 md:px-4 md:pb-4 md:pt-28">
        <div className="rounded-t-[32px] sm:rounded-[36px] bg-canvas px-4 py-10 sm:px-6 sm:py-16 md:px-16 md:py-32 text-ink">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <div>
              <h1 className="font-tight text-4xl sm:text-6xl md:text-8xl font-bold leading-[0.95] tracking-[-0.04em]">
                What should we
                <br />
                tell next?
              </h1>
              <p className="mt-4 sm:mt-6 font-serif text-2xl sm:text-3xl md:text-4xl italic text-stone">Your curiosity sets the archive.</p>
            </div>
            <div className="hidden md:block">
              <TalkingGangan lines={ganganSiteLines.request} size={140} mood={mood} bubbleClassName="w-60" />
            </div>
          </div>

          <ol aria-label="Request steps" className="mt-14 flex flex-wrap items-center gap-2">
            {STEPS.map((s, i) =>
            <li key={s} className="flex items-center gap-2">
                <span
                aria-current={i === stepIdx ? 'step' : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${i === stepIdx ? 'bg-ink text-canvas' : i < stepIdx ? 'bg-hair text-ink' : 'text-stone'}`}>
                
                  {s}
                </span>
                {i < STEPS.length - 1 && <span aria-hidden className="h-px w-6 bg-hair" />}
              </li>
            )}
          </ol>

          <RequestPayment
            open={state === 'pay'}
            requestText={text.trim()}
            requestType={type}
            userEmail={email.trim() || user?.email || ''}
            outcome={paymentOutcome}
            onClose={closePayment}
            onPaid={onPaid} />
          

          <AnimatePresence mode="wait">
            {state !== 'sent' ?
            <motion.form
              key="form"
              onSubmit={submit}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="mt-8 grid gap-10 rounded-[32px] bg-paperwhite p-6 md:p-12 lg:grid-cols-12 lg:gap-16"
              noValidate>
              
                <div className="lg:col-span-7">
                  <label htmlFor="req-text" className="font-mono text-[11px] uppercase tracking-widest text-stone">I want to know…</label>
                  <textarea
                  id="req-text"
                  value={text}
                  onChange={(e) => {
                    setText(e.target.value);
                    if (error) setError('');
                  }}
                  rows={4}
                  placeholder={requestPrompts[ph]}
                  className="mt-3 w-full resize-none bg-transparent font-tight text-3xl font-semibold leading-snug tracking-tight placeholder:text-stone/50 focus:outline-none md:text-4xl" />
                
                  {/* Mobile: only the last two short pills */}
                  <div className="mt-4 flex flex-wrap gap-2 sm:hidden">
                    {requestPrompts.slice(-2).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setText(p)}
                        className="rounded-full bg-canvas px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:bg-hair"
                      >
                        {p}
                      </button>
                    ))}
                  </div>

                  {/* Tablet/Desktop: all prompts */}
                  <div className="mt-4 hidden sm:flex flex-wrap gap-2">
                    {requestPrompts.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setText(p)}
                        className="rounded-full bg-canvas px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-hair"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-6 border-t border-hair pt-10 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-stone">It’s about a…</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {requestTypes.map((t) =>
                    <button key={t} type="button" onClick={() => setType(t)} aria-pressed={type === t} className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${type === t ? 'bg-ink text-canvas' : 'bg-canvas hover:bg-hair'}`}>
                          {t}
                        </button>
                    )}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="req-why" className="font-mono text-[11px] uppercase tracking-widest text-stone">Why are you curious? (optional)</label>
                    <input id="req-why" value={why} onChange={(e) => setWhy(e.target.value)} placeholder="My grandma was there…" className="mt-3 w-full rounded-full bg-canvas px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-crier" />
                  </div>
                  <div>
                    <label htmlFor="req-email" className="font-mono text-[11px] uppercase tracking-widest text-stone">Email me when it drops (optional)</label>
                    <input id="req-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" className="mt-3 w-full rounded-full bg-canvas px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-crier" />
                  </div>
                  <div className="mt-auto flex flex-col gap-3 pt-2">
                    <button type="submit" disabled={state === 'sending'} className="inline-flex items-center justify-between gap-3 whitespace-nowrap rounded-full bg-ink py-2 pl-6 pr-2 text-sm font-semibold text-canvas transition-transform duration-150 active:scale-[0.99]">
                      {state === 'sending' ? 'Sending…' : 'Continue to research fee'}
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-crier text-white">
                        {state === 'sending' ? <Loader2Icon className="h-4 w-4 animate-spin" /> : <ArrowUpRightIcon className="h-4 w-4" />}
                      </span>
                    </button>
                    <p className={`text-sm ${error ? 'text-emberdeep' : 'text-stone'}`} role={error ? 'alert' : undefined}>
                      {error || `Next: a research fee you choose, from ₦${REQUEST_MIN_FEE.toLocaleString()}.`}
                    </p>
                  </div>
                </div>
              </motion.form> :

            <motion.div key="sent" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }} className="mt-8 flex flex-col items-start justify-between gap-8 rounded-[32px] bg-ink p-8 text-canvas md:flex-row md:items-center md:p-14">
                <div className="flex items-center gap-6">
                  <Gangan size={110} mood="excited" />
                  <div>
                    <h2 className="font-tight text-4xl font-bold tracking-tight">Paid. Your request is in.</h2>
                    <p className="mt-2 max-w-md text-canvas/65">It joined the queue below with your first vote. We’ll email you when research starts.</p>
                    {receipt &&
                  <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3 text-sm">
                        <div>
                          <dt className="text-canvas/50">Research fee</dt>
                          <dd className="mt-0.5 font-semibold">₦{receipt.amount.toLocaleString()}</dd>
                        </div>
                        <div>
                          <dt className="text-canvas/50">Reference</dt>
                          <dd className="mt-0.5 font-mono font-semibold">{receipt.ref}</dd>
                        </div>
                        <div>
                          <dt className="text-canvas/50">Status</dt>
                          <dd className="mt-0.5 font-semibold text-criersoft">In the queue</dd>
                        </div>
                      </dl>
                  }
                  </div>
                </div>
                <button type="button" onClick={reset} className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-canvas px-6 py-[15px] text-sm font-semibold text-ink">
                  <SparklesIcon className="h-4 w-4" /> Ask another
                </button>
              </motion.div>
            }
          </AnimatePresence>

          <section className="mt-28 md:mt-40">
            <div className="flex items-end justify-between gap-6">
              <h2 className="font-tight text-5xl font-bold leading-[0.95] tracking-[-0.04em] md:text-7xl">
                The queue.
                <br />
                <span className="font-serif font-normal italic text-stone">Vote it up.</span>
              </h2>
              <p className="hidden max-w-xs text-sm text-stone md:block">The most-wanted stories get researched first. One vote each.</p>
            </div>
            {sorted.length === 0 ? (
              <div className="mt-12 rounded-[28px] bg-paperwhite p-12 text-center text-stone border border-hair">
                <p className="font-tight text-2xl font-bold text-ink">The queue is empty.</p>
                <p className="mt-2 text-sm max-w-md mx-auto text-stone">
                  No public story requests yet. Ask the first story above to start the community investigation queue!
                </p>
              </div>
            ) : (
              <motion.ol layout className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {sorted.map((r, i) => {
                  const on = voted.has(r.id);
                  return (
                    <motion.li
                      layout
                      transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                      key={r.id}
                      id={`request-${r.id}`}
                      className={`flex flex-col rounded-[28px] bg-paperwhite p-7 transition-all duration-500 ${
                        highlightedId === r.id ? 'ring-2 ring-crier shadow-xl scale-[1.02]' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-tight text-4xl font-bold tracking-tight text-hair">#{i + 1}</span>
                        <span className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider ${r.status === 'In production' ? 'bg-crier text-white' : 'bg-canvas text-stone'}`}>{r.status}</span>
                      </div>
                      <p className="mt-6 text-lg font-medium leading-snug">{r.text}</p>
                      <div className="mt-auto flex items-center justify-between pt-8">
                        <span className="font-mono text-[11px] uppercase tracking-widest text-stone">{r.type}</span>
                        <button
                          type="button"
                          onClick={() => vote(r.id)}
                          aria-pressed={on}
                          aria-label={`${on ? 'Remove vote from' : 'Vote for'}: ${r.text}`}
                          className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${on ? 'bg-crier text-white' : 'bg-canvas hover:bg-hair'}`}>
                          
                          <ArrowUpIcon className="h-4 w-4" /> {r.votes.toLocaleString()}
                        </button>
                      </div>
                    </motion.li>);

                })}
              </motion.ol>
            )}

          </section>
        </div>
      </main>
      <SiteFooter />
    </div>);

}