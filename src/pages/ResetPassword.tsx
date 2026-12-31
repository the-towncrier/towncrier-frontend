import { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { KeyRoundIcon } from 'lucide-react';
import { TowncrierMark } from '../components/brand/TowncrierLogo';
import { Gangan } from '../components/mascot/Gangan';
import { useAuth } from '../contexts/AuthContext';
import { resetPassword } from '../lib/neonAuth';
import { userMessage } from '../lib/api';

const MIN_PASSWORD_LENGTH = 8;
const BAD_LINK = 'This reset link has expired or was already used. Ask for a new one from the sign-in box.';

/** Where the emailed reset link lands: Neon Auth checks the link, then sends the reader here with ?token= (or ?error=). */
export function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get('token') || '';
  const navigate = useNavigate();
  const { user, isAuthModalOpen, openAuthModal } = useAuth();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const askedToSignIn = useRef(false);

  // Signing in leaves this page on screen, so go home once the sign-in box closes with someone signed in.
  useEffect(() => {
    if (askedToSignIn.current && !isAuthModalOpen && user) navigate('/');
  }, [isAuthModalOpen, user, navigate]);

  const linkIsBad = !token || Boolean(params.get('error'));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < MIN_PASSWORD_LENGTH) {
      setError(`Your password needs at least ${MIN_PASSWORD_LENGTH} characters.`);
      return;
    }
    if (password !== confirm) {
      setError("The two passwords don't match.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await resetPassword(token, password);
      setDone(true);
    } catch (err) {
      setError(userMessage(err, "We couldn't change your password. Please try again."));
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-xl border border-hair bg-white px-4 py-3 text-sm text-ink outline-none focus:border-crier focus:ring-2 focus:ring-crier/20';

  return (
    <div className="min-h-screen w-full bg-ink flex items-center justify-center p-3 sm:p-6 md:p-8 selection:bg-crier selection:text-white">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-md rounded-[28px] bg-paperwhite p-8 text-ink shadow-2xl border border-white/10 text-center"
      >
        <div className="flex items-center justify-center gap-2.5">
          <TowncrierMark className="h-6 w-6 text-crier" live />
          <span className="font-tight text-xl font-bold tracking-tight">Towncrier</span>
        </div>
        <div className="my-6 flex justify-center">
          <Gangan size={96} mood={linkIsBad ? 'surprised' : 'excited'} />
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/5 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-stone font-semibold">
          <KeyRoundIcon className="h-3 w-3" /> Reset password
        </span>

        {done ? (
          <>
            <p className="mt-5 text-sm text-stone">Your password is changed. Sign in with the new one.</p>
            <button
              type="button"
              onClick={() => {
                askedToSignIn.current = true;
                openAuthModal('signin');
              }}
              className="mt-6 w-full rounded-full bg-crier py-3 text-sm font-bold text-white shadow-md hover:bg-crierdeep transition-all"
            >
              Sign in
            </button>
          </>
        ) : linkIsBad ? (
          <>
            <p className="mt-5 text-sm text-stone">{BAD_LINK}</p>
            <button
              type="button"
              onClick={() => openAuthModal('signin')}
              className="mt-6 w-full rounded-full border border-hair py-3 text-sm font-bold text-ink hover:bg-canvas transition-all"
            >
              Back to sign in
            </button>
          </>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 text-left">
            <p className="text-center text-sm text-stone">Choose a new password for your Towncrier account.</p>
            <label htmlFor="reset-password" className="mt-5 block text-xs font-semibold text-stone">
              New password
            </label>
            <input
              id="reset-password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`${inputClass} mt-1`}
            />
            <label htmlFor="reset-confirm" className="mt-4 block text-xs font-semibold text-stone">
              Confirm new password
            </label>
            <input
              id="reset-confirm"
              type="password"
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className={`${inputClass} mt-1`}
            />
            {error && <p className="mt-3 text-xs text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={submitting}
              className="mt-6 w-full rounded-full bg-crier py-3 text-sm font-bold text-white shadow-md hover:bg-crierdeep transition-all disabled:opacity-60"
            >
              {submitting ? 'Saving…' : 'Change password'}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}
