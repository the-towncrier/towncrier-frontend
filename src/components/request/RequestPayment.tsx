import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircleIcon, ArrowUpRightIcon, CheckIcon, Loader2Icon, LockIcon, XIcon } from 'lucide-react';
import { REQUEST_MIN_FEE, feeCovers, requestFeePresets } from '../../data/requests';
import { userMessage } from '../../lib/api';
import { pay as startPayment } from '../../lib/payments';

type Phase = 'choose' | 'processing' | 'success' | 'error';

interface RequestPaymentProps {
  open: boolean;
  requestText: string;
  requestType: string;
  why?: string;
  userEmail?: string;
  outcome?: 'success' | 'error';
  onClose: () => void;
  onPaid: (amount: number, reference: string) => void;
}

export function RequestPayment({ open, requestText, requestType, why = '', userEmail, outcome: _outcome, onClose, onPaid }: RequestPaymentProps) {
  const [amount, setAmount] = useState<number>(REQUEST_MIN_FEE);
  const [custom, setCustom] = useState('');
  const [error, setError] = useState('');
  const [phase, setPhase] = useState<Phase>('choose');
  const [receipt, setReceipt] = useState<{amount: number;ref: string;} | null>(null);

  const value = custom ? Number(custom) : amount;
  const belowMin = !value || value < REQUEST_MIN_FEE;

  useEffect(() => {
    if (!open) return;
    setPhase('choose');
    setError('');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const pay = async () => {
    if (belowMin) {
      setError(`The minimum is ₦${REQUEST_MIN_FEE.toLocaleString()}.`);
      return;
    }
    setError('');
    setPhase('processing');
    try {
      const paid = await startPayment({
        kind: 'story_request',
        email: userEmail?.trim() || 'requester@towncrier.ng',
        amount: value,
        topic: requestText,
        why,
        category: requestType,
      });
      if (!paid) {
        setPhase('choose');
        return;
      }
      setReceipt({ amount: paid.amount, ref: paid.reference });
      setPhase('success');
    } catch (e) {
      setError(userMessage(e, 'Your payment could not be completed. You have not been charged.'));
      setPhase('choose');
    }
  };

  const finish = () => {
    if (receipt) onPaid(receipt.amount, receipt.ref);
  };

  const dismiss = () => {
    if (phase === 'processing') return;
    if (phase === 'success') finish();else
    onClose();
  };

  return (
    <AnimatePresence>
      {open &&
      <motion.div
        className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/60 p-3 backdrop-blur-sm sm:items-center sm:p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) dismiss();
        }}>
        
          <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pay-title"
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.98 }}
          transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
          className="relative w-full max-w-lg overflow-hidden rounded-[32px] bg-paperwhite p-7 text-ink shadow-2xl md:p-10">
          
            {phase !== 'processing' &&
          <button type="button" onClick={dismiss} aria-label="Close" className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-canvas transition-colors hover:bg-hair">
                <XIcon className="h-4 w-4" />
              </button>
          }

            <AnimatePresence mode="wait" initial={false}>
              {phase === 'choose' &&
            <motion.div key="choose" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-stone">Research fee · {requestType}</p>
                  <h2 id="pay-title" className="mt-3 pr-12 font-tight text-3xl font-bold leading-tight tracking-tight">Pay what you like</h2>
                  <p className="mt-3 line-clamp-2 text-stone">“{requestText}”</p>

                  <div role="radiogroup" aria-label="Fee amount" className="mt-8 grid grid-cols-2 gap-2">
                    {requestFeePresets.map((p) => {
                  const on = !custom && amount === p;
                  return (
                    <button
                      key={p}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => {
                        setAmount(p);
                        setCustom('');
                        setError('');
                      }}
                      className={`rounded-full py-3.5 text-sm font-semibold transition-colors ${on ? 'bg-crier text-white' : 'bg-canvas hover:bg-hair'}`}>
                      
                          ₦{p.toLocaleString()}
                        </button>);

                })}
                  </div>
                  <label htmlFor="fee-custom" className="mt-2 flex items-center gap-2 rounded-full bg-canvas px-5 py-3.5 focus-within:ring-2 focus-within:ring-crier/30">
                    <span className="font-semibold text-stone">₦</span>
                    <input
                  id="fee-custom"
                  inputMode="numeric"
                  value={custom}
                  onChange={(e) => {
                    setCustom(e.target.value.replace(/\D/g, '').slice(0, 9));
                    setError('');
                  }}
                  placeholder={`Another amount (min ${REQUEST_MIN_FEE.toLocaleString()})`}
                  className="w-full bg-transparent text-sm focus:outline-none" />
                
                  </label>
                  <p className={`mt-2 pl-5 text-xs ${error || custom && belowMin ? 'text-emberdeep' : 'text-stone'}`} role={error ? 'alert' : undefined}>
                    {error || (custom && belowMin ? `Minimum is ₦${REQUEST_MIN_FEE.toLocaleString()}.` : `Anything from ₦${REQUEST_MIN_FEE.toLocaleString()} up.`)}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-stone">
                    {feeCovers.map((c) =>
                <li key={c} className="flex items-center gap-1.5">
                        <CheckIcon className="h-3.5 w-3.5 text-crier" /> {c}
                      </li>
                )}
                  </ul>

                  <button
                type="button"
                onClick={pay}
                className="mt-8 flex w-full items-center justify-between gap-3 whitespace-nowrap rounded-full bg-crier py-2 pl-6 pr-2 text-sm font-semibold text-white transition-transform duration-150 active:scale-[0.99]">
                
                    Pay ₦{(value || 0).toLocaleString()}
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </span>
                  </button>
                  <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-stone">
                    <LockIcon className="h-3 w-3" /> You’ll finish paying on our secure checkout partner
                  </p>
                </motion.div>
            }

              {phase === 'processing' &&
            <motion.div key="processing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="flex flex-col items-center py-12 text-center" aria-live="polite">
                  <Loader2Icon className="h-10 w-10 animate-spin text-crier" />
                  <h2 id="pay-title" className="mt-6 font-tight text-2xl font-bold tracking-tight">Waiting for payment…</h2>
                  <p className="mt-2 text-sm text-stone">Complete the payment in the checkout window.</p>
                </motion.div>
            }

              {phase === 'success' && receipt &&
            <motion.div key="success" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }} className="flex flex-col items-center pt-4 text-center" aria-live="polite">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-crier text-white">
                    <CheckIcon className="h-8 w-8" />
                  </span>
                  <h2 id="pay-title" className="mt-6 font-tight text-3xl font-bold tracking-tight">Payment successful</h2>
                  <p className="mt-2 text-stone">Your request is in the queue.</p>
                  <dl className="mt-8 grid w-full grid-cols-2 gap-2 text-left">
                    <div className="rounded-[20px] bg-canvas p-4">
                      <dt className="text-xs text-stone">Amount</dt>
                      <dd className="mt-1 font-semibold">₦{receipt.amount.toLocaleString()}</dd>
                    </div>
                    <div className="rounded-[20px] bg-canvas p-4">
                      <dt className="text-xs text-stone">Reference</dt>
                      <dd className="mt-1 break-all font-mono text-sm font-semibold">{receipt.ref}</dd>
                    </div>
                  </dl>
                  <button type="button" onClick={finish} className="mt-8 w-full rounded-full bg-ink py-4 text-sm font-semibold text-canvas">
                    Done
                  </button>
                </motion.div>
            }

              {phase === 'error' &&
            <motion.div key="error" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }} className="flex flex-col items-center pt-4 text-center" role="alert">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emberdeep/10 text-emberdeep">
                    <AlertCircleIcon className="h-8 w-8" />
                  </span>
                  <h2 id="pay-title" className="mt-6 font-tight text-3xl font-bold tracking-tight">Payment didn’t go through</h2>
                  <p className="mt-2 max-w-sm text-stone">No money was taken. Your request is saved, so you can try again.</p>
                  <div className="mt-8 grid w-full gap-2 sm:grid-cols-2">
                    <button type="button" onClick={() => setPhase('choose')} className="rounded-full bg-crier py-4 text-sm font-semibold text-white">
                      Try again
                    </button>
                    <button type="button" onClick={onClose} className="rounded-full bg-canvas py-4 text-sm font-semibold transition-colors hover:bg-hair">
                      Not now
                    </button>
                  </div>
                </motion.div>
            }
            </AnimatePresence>
          </motion.div>
        </motion.div>
      }
    </AnimatePresence>);

}