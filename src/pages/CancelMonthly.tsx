import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2Icon, AlertCircleIcon, ArrowLeftIcon, HeartIcon } from 'lucide-react';
import { userMessage } from '../lib/api';
import { cancelMonthlyGift } from '../lib/payments';

const LINK_HELP = 'Open the cancel link in your latest Towncrier gift email, or email inbox@thetowncrier.fyi and we will cancel it for you.';

export function CancelMonthly() {
  const [searchParams] = useSearchParams();
  // A signed token from the email link: only the donor the email was sent to can cancel the gift.
  const token = searchParams.get('token') || '';

  const [isLoading, setIsLoading] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(token ? null : LINK_HELP);

  const handleCancel = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setIsLoading(true);
    setErrorMessage(null);
    try {
      await cancelMonthlyGift(token);
      setIsDone(true);
    } catch (err) {
      setErrorMessage(userMessage(err, "We couldn't cancel your monthly gift. Please try again."));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F131C] text-white flex flex-col justify-between selection:bg-crier selection:text-white">
      <header className="border-b border-white/10 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link to="/" className="font-tight font-extrabold text-lg tracking-tight text-white">
            towncrier
          </Link>
          <Link to="/" className="text-xs font-mono text-canvas/60 hover:text-white transition-colors flex items-center gap-1.5">
            <ArrowLeftIcon className="w-3.5 h-3.5" />
            <span>Visit website</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl backdrop-blur-xl"
        >
          {isDone ? (
            <div className="text-center py-2">
              <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2Icon className="w-7 h-7" />
              </div>
              <h1 className="font-tight text-2xl font-bold tracking-tight mb-2">Your monthly gift is cancelled</h1>
              <p className="text-canvas/60 text-sm leading-relaxed mb-6">
                You won't be charged again. Thank you for every month you gave.
              </p>
              <Link
                to="/"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-crier hover:bg-crierdeep text-white font-tight font-bold text-sm py-3.5 px-6 transition-all"
              >
                Back to Towncrier →
              </Link>
            </div>
          ) : (
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-mono uppercase tracking-wider font-bold mb-5">
                <HeartIcon className="w-3 h-3" />
                <span>Monthly gift</span>
              </div>
              <h1 className="font-tight text-2xl font-bold tracking-tight mb-2">Cancel your monthly gift</h1>
              <p className="text-canvas/60 text-sm leading-relaxed mb-6">
                Are you sure? Your card won't be charged again.
              </p>

              {errorMessage && (
                <div role="alert" className="mb-5 p-3.5 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2">
                  <AlertCircleIcon className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleCancel}>
                <button
                  type="submit"
                  disabled={isLoading || !token}
                  className="w-full rounded-full bg-red-500 hover:bg-red-600 disabled:opacity-50 text-white font-tight font-bold text-sm py-3.5 px-6 transition-all"
                >
                  {isLoading ? 'Cancelling…' : 'Cancel my monthly gift'}
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-white/10 text-center">
                <Link to="/" className="text-xs font-medium text-canvas/50 hover:text-white transition-colors">
                  Never mind, keep giving →
                </Link>
              </div>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
