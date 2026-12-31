import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LockIcon, ShieldAlertIcon } from 'lucide-react';
import { TowncrierMark } from '../components/brand/TowncrierLogo';
import { Gangan } from '../components/mascot/Gangan';
import { useAuth } from '../contexts/AuthContext';

/** Admins sign in with their normal Neon Auth account; the server decides who is an admin. */
export function AdminLogin() {
  const navigate = useNavigate();
  const { user, adminRole, loading, openAuthModal, signOut } = useAuth();

  useEffect(() => {
    if (adminRole) navigate('/admin');
  }, [adminRole, navigate]);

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
          <Gangan size={96} mood={user && !adminRole && !loading ? 'surprised' : 'excited'} />
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/5 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-stone font-semibold">
          <LockIcon className="h-3 w-3" /> Admin Console
        </span>

        {loading ? (
          <p className="mt-5 text-sm text-stone">Checking your session…</p>
        ) : !user ? (
          <>
            <p className="mt-5 text-sm text-stone">Sign in with your Towncrier account to open the admin console. Invited as an admin? Use the link in your invite email to set your password.</p>
            <button
              type="button"
              onClick={() => openAuthModal('signin')}
              className="mt-6 w-full rounded-full bg-crier py-3 text-sm font-bold text-white shadow-md hover:bg-crierdeep transition-all"
            >
              Sign in
            </button>
          </>
        ) : (
          <>
            <div className="mt-5 flex items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-left text-xs text-amber-800">
              <ShieldAlertIcon className="h-4 w-4 shrink-0" />
              <span>
                {user.email} is not an admin account. Ask a super admin to add this email, or sign in with a different
                account.
              </span>
            </div>
            <button
              type="button"
              onClick={() => signOut().then(() => openAuthModal('signin'))}
              className="mt-6 w-full rounded-full border border-hair py-3 text-sm font-bold text-ink hover:bg-canvas transition-all"
            >
              Use a different account
            </button>
          </>
        )}
      </motion.div>
    </div>
  );
}
