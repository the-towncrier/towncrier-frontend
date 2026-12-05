import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2Icon, AlertCircleIcon, ArrowLeftIcon, MailXIcon } from 'lucide-react';
import { setSubscriptionFromLink } from '../lib/data';

const LINK_HELP = 'Open the unsubscribe link at the bottom of any Towncrier email, or reply to one and ask us to stop.';

export function Unsubscribe() {
  const [searchParams] = useSearchParams();
  // A signed token from the email link: only the reader the email was sent to can change their subscription.
  const token = searchParams.get('token') || '';

  const [email, setEmail] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(token ? null : LINK_HELP);
  const [resubscribed, setResubscribed] = useState<boolean>(false);

  const handleConfirmUnsubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setIsLoading(true);
    setErrorMessage(null);
    const res = await setSubscriptionFromLink(token, 'unsubscribe');
    if (res.success) {
      setEmail(res.email || '');
      setResubscribed(false);
      setIsSuccess(true);
    } else {
      setErrorMessage(res.error || LINK_HELP);
    }
    setIsLoading(false);
  };

  const handleResubscribe = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    const res = await setSubscriptionFromLink(token, 'resubscribe');
    if (res.success) {
      setResubscribed(true);
    } else {
      setErrorMessage(res.error || "We couldn't resubscribe you. Please try again.");
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0F131C] text-white flex flex-col justify-between selection:bg-crier selection:text-white">
      {/* Navigation Header */}
      <header className="border-b border-white/10 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-5 h-5 rounded-full border-2 border-white flex items-center justify-center transition-transform group-hover:scale-105">
              <div className="w-1.5 h-1.5 rounded-full bg-white" />
            </div>
            <span className="font-tight font-extrabold text-lg tracking-tight text-white">towncrier</span>
          </Link>

          <Link
            to="/"
            className="text-xs font-mono text-canvas/60 hover:text-white transition-colors flex items-center gap-1.5"
          >
            <ArrowLeftIcon className="w-3.5 h-3.5" />
            <span>Visit website</span>
          </Link>
        </div>
      </header>

      {/* Main Card Container */}
      <main className="flex-1 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl backdrop-blur-xl"
        >
          {!isSuccess ? (
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-mono uppercase tracking-wider font-bold mb-5">
                <MailXIcon className="w-3 h-3" />
                <span>Email preferences</span>
              </div>

              <h1 className="font-tight text-2xl font-bold tracking-tight text-white mb-2">
                Unsubscribe from newsletter
              </h1>
              <p className="text-canvas/60 text-sm leading-relaxed mb-6">
                Are you sure? You'll stop getting new stories and newsletters from us.
              </p>

              {errorMessage && (
                <div className="mb-5 p-3.5 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2">
                  <AlertCircleIcon className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleConfirmUnsubscribe} className="space-y-4">
                <button
                  type="submit"
                  disabled={isLoading || !token}
                  className="w-full rounded-full bg-red-500 hover:bg-red-600 disabled:opacity-50 text-white font-tight font-bold text-sm py-3.5 px-6 transition-all shadow-lg shadow-red-500/20 flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <span>Unsubscribe</span>
                  )}
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-white/10 text-center">
                <Link
                  to="/"
                  className="text-xs font-medium text-canvas/50 hover:text-white transition-colors"
                >
                  Never mind, keep me subscribed →
                </Link>
              </div>
            </div>
          ) : (
            <div className="text-center py-2">
              <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2Icon className="w-7 h-7" />
              </div>

              <h2 className="font-tight text-2xl font-bold tracking-tight text-white mb-2">
                You're unsubscribed
              </h2>
              <p className="text-canvas/60 text-sm leading-relaxed mb-6">
                <span className="text-white font-medium">{email}</span> won't get Towncrier newsletters any more.
              </p>

              {errorMessage && (
                <p role="alert" className="mb-4 text-xs text-red-400">{errorMessage}</p>
              )}

              {resubscribed ? (
                <div className="mb-6 p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-medium">
                  🎉 Welcome back! You are now resubscribed.
                </div>
              ) : (
                <div className="mb-6">
                  <button
                    type="button"
                    onClick={handleResubscribe}
                    disabled={isLoading}
                    className="text-xs font-mono text-crier hover:underline transition-colors"
                  >
                    Unsubscribed by mistake? Resubscribe
                  </button>
                </div>
              )}

              <Link
                to="/"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-crier hover:bg-crierdeep text-white font-tight font-bold text-sm py-3.5 px-6 transition-all shadow-lg shadow-crier/20"
              >
                <span>Back to Towncrier →</span>
              </Link>
            </div>
          )}
        </motion.div>
      </main>

      {/* Clean Footer */}
      <footer className="border-t border-white/10 px-6 py-4 text-center">
        <p className="text-xs text-canvas/40 font-mono">
          Towncrier · 14 Broad Street, Lagos Island, Nigeria · Stories that echo across generations.
        </p>
      </footer>
    </div>
  );
}
