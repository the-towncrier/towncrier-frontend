import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRightIcon, CheckIcon, HeartIcon, Loader2Icon, LockIcon, MailIcon, ShieldCheckIcon, UserCheckIcon, XIcon } from 'lucide-react';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { TowncrierMark } from '../components/brand/TowncrierLogo';
import { donationTiers, fundingAllocation, productionFacts } from '../data/funding';
import { addDonation } from '../lib/data';
import { openPaystackModal } from '../lib/paystack';
import { sendDonationThankYouEmail } from '../lib/email';
import { useAuth } from '../contexts/AuthContext';
import { SEOHead } from '../components/SEOHead';

type Freq = 'once' | 'monthly';
type State = 'idle' | 'processing';

export function Support() {
  const { user } = useAuth();
  const [freq, setFreq] = useState<Freq>('once');
  const [amount, setAmount] = useState<number>(donationTiers[1].amount);
  const [custom, setCustom] = useState('');
  const [email, setEmail] = useState(user?.email || '');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [state, setState] = useState<State>('idle');
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (user?.email && !email) {
      setEmail(user.email);
    }
  }, [user?.email]);
  const [donationReceipt, setDonationReceipt] = useState<{
    amount: number;
    freq: Freq;
    email: string;
    isAnonymous: boolean;
    ref: string;
  } | null>(null);

  const value = custom ? Number(custom) : amount;

  const give = () => {
    if (!value || value < 500) {
      setError('Minimum gift is ₦500.');
      return;
    }
    if (!isAnonymous && email.trim() && !/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setState('processing');

    const donorEmail = isAnonymous || !email.trim() ? 'anonymous@towncrier.ng' : email.trim();

    openPaystackModal({
      amount: value,
      email: donorEmail,
      metadata: {
        frequency: freq,
        is_anonymous: isAnonymous,
        category: 'Towncrier Reader Donation',
      },
      onSuccess: async (transaction) => {
        const paymentRef = transaction.reference;
        try {
          await addDonation({
            email: isAnonymous ? '' : email.trim(),
            is_anonymous: isAnonymous,
            amount: value,
            frequency: freq,
            payment_ref: paymentRef,
          });

          if (!isAnonymous && email.trim()) {
            sendDonationThankYouEmail({
              email: email.trim(),
              name: email.split('@')[0],
              amount: value,
              paymentRef,
            }).catch((err) => console.warn('Donation thank you email failed:', err));
          }

          setDonationReceipt({
            amount: value,
            freq,
            email: isAnonymous ? '' : email.trim(),
            isAnonymous,
            ref: paymentRef,
          });

          setState('idle');
          setShowModal(true);
        } catch (err) {
          console.error('Failed to record donation:', err);
          setState('idle');
          setShowModal(true);
        }
      },
      onCancel: () => {
        setState('idle');
      },
    });
  };

  return (
    <div className="min-h-screen w-full bg-ink">
      <SEOHead
        title="Support Us · Keep the Stories Loud"
        description="Towncrier is reader-funded. Your gift pays for the research, archives, sound, and design behind every story."
        image="https://thetowncrier.fyi/images/funding/funding-archive.jpg"
      />
      <SiteHeader />
      <main className="px-0 pb-0 pt-20 sm:px-3 sm:pb-3 sm:pt-24 md:px-4 md:pb-4 md:pt-28">
        <div className="mx-auto rounded-t-[32px] sm:rounded-[36px] bg-canvas px-4 py-10 sm:px-6 sm:py-16 md:px-16 md:py-32 text-ink">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-6">
              <h1 className="font-tight text-4xl sm:text-6xl md:text-8xl font-bold leading-[0.95] tracking-[-0.04em]">
                Keep the
                <br />
                stories <span className="font-serif font-normal italic text-crierdeep">loud.</span>
              </h1>
              <p className="mt-4 sm:mt-6 max-w-md text-base sm:text-lg text-stone">
                Towncrier is reader-funded. Your gift pays for the research, archives, sound, and design behind every story.
              </p>
              <dl className="mt-8 grid grid-cols-3 gap-2 sm:mt-12 sm:gap-4 border-t border-hair pt-6 sm:pt-8">
                {productionFacts.map((f) => (
                  <div key={f.label} className="min-w-0">
                    <dd className="font-tight text-xl sm:text-3xl md:text-4xl font-bold tracking-tight">{f.value}</dd>
                    <dt className="mt-1 text-[11px] sm:text-xs text-stone leading-tight">{f.label}</dt>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[28px] bg-paperwhite p-5 md:p-7 shadow-sm">
                <div role="radiogroup" aria-label="Frequency" className="grid grid-cols-2 gap-1 rounded-full bg-canvas p-1">
                  {(['once', 'monthly'] as Freq[]).map((f) => (
                    <button
                      key={f}
                      type="button"
                      role="radio"
                      aria-checked={freq === f}
                      onClick={() => setFreq(f)}
                      className={`rounded-full py-2.5 text-sm font-semibold transition-colors ${
                        freq === f ? 'bg-ink text-canvas' : 'text-stone hover:text-ink'
                      }`}
                    >
                      {f === 'once' ? 'One-time' : 'Monthly'}
                    </button>
                  ))}
                </div>

                <div role="radiogroup" aria-label="Amount" className="mt-4 grid grid-cols-2 gap-2">
                  {donationTiers.map((t) => {
                    const on = !custom && amount === t.amount;
                    return (
                      <button
                        key={t.amount}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => {
                          setAmount(t.amount);
                          setCustom('');
                          setError('');
                        }}
                        className={`group relative overflow-hidden rounded-[20px] text-left text-white ring-offset-2 ring-offset-paperwhite transition-[box-shadow] ${
                          on ? 'ring-2 ring-crier' : ''
                        }`}
                      >
                        <img
                          src={t.image}
                          alt={`${t.impact} - ₦${t.amount.toLocaleString()}`}
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src = '/images/funding/funding-archive.jpg';
                          }}
                          className="archival h-32 w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105 md:h-36"
                        />
                        <div className={`absolute inset-0 transition-colors ${on ? 'bg-black/35' : 'bg-black/55'}`} />
                        <div className="absolute inset-x-0 bottom-0 p-4">
                          <p className="font-tight text-2xl font-bold tracking-tight">₦{t.amount.toLocaleString()}</p>
                          <p className="text-xs text-white/80">{t.impact}</p>
                        </div>
                        {on && (
                          <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-crier text-white">
                            <CheckIcon className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Custom Amount */}
                <label
                  htmlFor="custom"
                  className="mt-4 flex items-center gap-2 rounded-2xl bg-canvas px-4 py-3 focus-within:ring-2 focus-within:ring-crier"
                >
                  <span className="font-semibold text-stone">₦</span>
                  <input
                    id="custom"
                    inputMode="numeric"
                    value={custom}
                    onChange={(e) => {
                      setCustom(e.target.value.replace(/\D/g, ''));
                      setError('');
                    }}
                    placeholder="Other amount"
                    className="w-full bg-transparent text-sm focus:outline-none"
                  />
                </label>

                {/* Email Field */}
                <div className="mt-4 space-y-3">
                  <div className="relative">
                    <label htmlFor="donor-email" className="sr-only">
                      Email address
                    </label>
                    <div className="flex items-center gap-2.5 rounded-2xl bg-canvas px-4 py-3 focus-within:ring-2 focus-within:ring-crier">
                      <MailIcon className="h-4 w-4 text-stone shrink-0" />
                      <input
                        id="donor-email"
                        type="email"
                        disabled={isAnonymous}
                        value={isAnonymous ? '' : email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setError('');
                        }}
                        placeholder={isAnonymous ? 'Anonymous donor (email hidden)' : 'Your email address (for gift receipt)'}
                        className={`w-full bg-transparent text-sm placeholder:text-stone/60 focus:outline-none ${
                          isAnonymous ? 'cursor-not-allowed text-stone italic' : 'text-ink'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Anonymous Checkmark */}
                  <label className="flex items-center gap-3 cursor-pointer select-none px-1 text-sm text-stone hover:text-ink transition-colors">
                    <input
                      type="checkbox"
                      checked={isAnonymous}
                      onChange={(e) => {
                        setIsAnonymous(e.target.checked);
                        setError('');
                      }}
                      className="h-4 w-4 rounded border-hair text-crier focus:ring-crier/20 accent-crier"
                    />
                    <span className="text-xs font-medium">
                      Make this an anonymous donation (hide my name & email)
                    </span>
                  </label>
                </div>

                {error && (
                  <p className="mt-3 text-sm text-emberdeep" role="alert">
                    {error}
                  </p>
                )}

                {/* Submit Button */}
                <button
                  type="button"
                  onClick={give}
                  disabled={state === 'processing'}
                  className="mt-5 flex w-full items-center justify-between rounded-full bg-ink py-2 pl-6 pr-2 text-sm font-semibold text-canvas transition-transform duration-150 active:scale-[0.99] disabled:opacity-75"
                >
                  {state === 'processing'
                    ? 'Processing gift…'
                    : `Give ₦${(value || 0).toLocaleString()}${freq === 'monthly' ? ' / month' : ''}`}
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-crier text-white">
                    {state === 'processing' ? (
                      <Loader2Icon className="h-4 w-4 animate-spin" />
                    ) : (
                      <ArrowUpRightIcon className="h-4 w-4" />
                    )}
                  </span>
                </button>

                {freq === 'monthly' && (
                  <div className="mt-3 rounded-xl bg-crierlight/40 border border-crier/20 p-2.5 text-[11px] text-crierdeep leading-relaxed">
                    <p className="font-semibold">Auto-Renewal Disclosure:</p>
                    <p>
                      Monthly contributions automatically renew on the same calendar day each month. You can cancel at any time with one click or by emailing <a href="mailto:inbox@thetowncrier.fyi" className="underline font-medium">inbox@thetowncrier.fyi</a> with zero cancellation fees. Covered by our <a href="/refund-policy" className="underline font-medium">Refund Policy</a>.
                    </p>
                  </div>
                )}

                <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-stone">
                  <LockIcon className="h-3 w-3" /> Secure Paystack checkout · cancel monthly any time
                </p>
              </div>
            </div>
          </div>

          <section className="mt-12 sm:mt-28 rounded-[28px] sm:rounded-[32px] bg-ink p-5 sm:p-8 text-canvas md:mt-40 md:p-14">
            <h2 className="font-tight text-2xl sm:text-3xl font-bold tracking-tight md:text-4xl">Where every ₦100 goes</h2>
            <div className="mt-8 flex h-14 overflow-hidden rounded-2xl">
              {fundingAllocation.map((f, i) => (
                <motion.div
                  key={f.label}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.04, ease: [0.23, 1, 0.32, 1] }}
                  className="origin-left border-r border-ink last:border-0"
                  style={{ width: `${f.pct}%`, backgroundColor: f.color }}
                  title={`${f.label}: ${f.pct}%`}
                />
              ))}
            </div>
            <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
              {fundingAllocation.map((f) => (
                <li key={f.label} className="flex items-center gap-2.5 text-sm">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: f.color }} />
                  <span className="text-canvas/70">{f.label}</span>
                  <span className="ml-auto font-mono text-xs">₦{f.pct}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      {/* Confirmation Celebration Popup Modal */}
      <AnimatePresence>
        {showModal && donationReceipt && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowModal(false);
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 15 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-lg overflow-hidden rounded-[32px] bg-paperwhite text-ink shadow-2xl p-7 md:p-10 border border-hair"
            >
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-canvas text-stone hover:text-ink transition-colors"
                aria-label="Close modal"
              >
                <XIcon className="h-4 w-4" />
              </button>

              <div className="flex flex-col items-center text-center">
                <div className="relative">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1, type: 'spring', stiffness: 260, damping: 20 }}
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-crier text-white shadow-lg shadow-crier/25"
                  >
                    <TowncrierMark className="h-12 w-12" live />
                  </motion.div>
                  <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-ink text-white ring-2 ring-paperwhite">
                    <HeartIcon className="h-3.5 w-3.5 fill-current text-crier" />
                  </span>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-crierlight px-3.5 py-1 text-xs font-semibold text-crierdeep">
                  <ShieldCheckIcon className="h-3.5 w-3.5" /> Gift Confirmed
                </span>

                <h2 className="mt-3 font-tight text-3xl font-bold tracking-tight md:text-4xl text-ink">
                  You just made a ripple.
                </h2>
                
                <p className="mt-2 text-stone text-sm md:text-base max-w-sm">
                  Your gift of{' '}
                  <span className="font-semibold text-ink">
                    ₦{donationReceipt.amount.toLocaleString()}
                  </span>
                  {donationReceipt.freq === 'monthly' ? ' a month' : ''} directly funds independent archival investigations.
                </p>

                <div className="mt-6 w-full rounded-2xl bg-canvas p-4 text-left border border-hair/50 space-y-2.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-stone">Donor Designation</span>
                    <span className="font-semibold text-ink flex items-center gap-1">
                      {donationReceipt.isAnonymous ? (
                        <>
                          <UserCheckIcon className="h-3.5 w-3.5 text-crier" />
                          Anonymous Patron
                        </>
                      ) : (
                        donationReceipt.email || 'Towncrier Reader'
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-stone">Payment Reference</span>
                    <span className="font-mono text-stone">{donationReceipt.ref}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-stone">Receipt Status</span>
                    <span className="text-emerald-700 font-medium">Recorded successfully</span>
                  </div>
                </div>

                <div className="mt-6 flex w-full flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="w-full rounded-full bg-ink py-3.5 text-sm font-semibold text-canvas shadow transition-all hover:bg-stone/90 active:scale-[0.99]"
                  >
                    Done & Return to Towncrier
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <SiteFooter />
    </div>
  );
}