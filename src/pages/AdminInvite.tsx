import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LockIcon } from 'lucide-react';
import { TowncrierMark } from '../components/brand/TowncrierLogo';
import { Gangan } from '../components/mascot/Gangan';
import { useAuth } from '../contexts/AuthContext';
import { acceptAdminInvite, getAdminInvite, type AdminRole } from '../lib/data';
import { userMessage } from '../lib/api';

const MIN_PASSWORD_LENGTH = 8;

/** The page behind the link in an admin invite email: the token says who is invited, so only a password is needed. */
export function AdminInvite() {
  const { token = '' } = useParams();
  const navigate = useNavigate();
  const { signInWithEmail } = useAuth();
  const [invite, setInvite] = useState<{ email: string; name: string; role: AdminRole } | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getAdminInvite(token)
      .then(setInvite)
      .catch((e) => setLoadError(userMessage(e, "We couldn't open this invite. Please try again.")));
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!invite) return;
    if (password.length < MIN_PASSWORD_LENGTH) {
      setFormError(`Your password needs at least ${MIN_PASSWORD_LENGTH} characters.`);
      return;
    }
    if (password !== confirm) {
      setFormError("The two passwords don't match.");
      return;
    }
    setSubmitting(true);
    setFormError(null);
    try {
      await acceptAdminInvite(token, password);
    } catch (err) {
      setFormError(userMessage(err, "We couldn't create your account. Please try again."));
      setSubmitting(false);
      return;
    }
    const { error } = await signInWithEmail(invite.email, password);
    if (error) {
      setFormError('Your account is ready, but signing in failed. Open the admin console and sign in with your new password.');
      setSubmitting(false);
      return;
    }
    navigate('/admin');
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
          <Gangan size={96} mood={loadError ? 'surprised' : 'excited'} />
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/5 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-stone font-semibold">
          <LockIcon className="h-3 w-3" /> Admin invite
        </span>

        {loadError ? (
          <>
            <p className="mt-5 text-sm text-stone">{loadError}</p>
            <Link
              to="/admin/login"
              className="mt-6 block w-full rounded-full border border-hair py-3 text-sm font-bold text-ink hover:bg-canvas transition-all"
            >
              Go to admin sign in
            </Link>
          </>
        ) : !invite ? (
          <p className="mt-5 text-sm text-stone">Opening your invite…</p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 text-left">
            <p className="text-center text-sm text-stone">
              Welcome, {invite.name}. You are invited as {invite.role === 'super_admin' ? 'a super admin' : 'an admin'}.
              Choose a password to finish.
            </p>
            <label className="mt-5 block text-xs font-semibold text-stone">Email</label>
            <input type="email" value={invite.email} readOnly className={`${inputClass} mt-1 bg-canvas text-stone`} />
            <label htmlFor="invite-password" className="mt-4 block text-xs font-semibold text-stone">
              Password
            </label>
            <input
              id="invite-password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`${inputClass} mt-1`}
            />
            <label htmlFor="invite-confirm" className="mt-4 block text-xs font-semibold text-stone">
              Confirm password
            </label>
            <input
              id="invite-confirm"
              type="password"
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className={`${inputClass} mt-1`}
            />
            {formError && <p className="mt-3 text-xs text-red-600">{formError}</p>}
            <button
              type="submit"
              disabled={submitting}
              className="mt-6 w-full rounded-full bg-crier py-3 text-sm font-bold text-white shadow-md hover:bg-crierdeep transition-all disabled:opacity-60"
            >
              {submitting ? 'Setting up…' : 'Create my account'}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}
