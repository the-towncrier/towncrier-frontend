import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRightIcon,
  EyeIcon,
  EyeOffIcon,
  KeyRoundIcon,
  Loader2Icon,
  LockIcon,
  MailIcon,
  ShieldAlertIcon,
  SparklesIcon,
} from 'lucide-react';
import { TowncrierMark } from '../components/brand/TowncrierLogo';
import { Gangan } from '../components/mascot/Gangan';
import { authenticateAdmin } from '../lib/data';

const AUTH_TOKEN_SIGNATURE = '0977d6a82fd0139fd0c892514f456f561e0f92f572e8c3e94f4458f0ff8a0e37';

export function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(() => {
    try {
      const stored = sessionStorage.getItem('tc_admin_failed_attempts');
      return stored ? parseInt(stored, 10) : 0;
    } catch {
      return 0;
    }
  });
  const [lockoutUntil, setLockoutUntil] = useState(() => {
    try {
      const stored = sessionStorage.getItem('tc_admin_lockout_until');
      return stored ? parseInt(stored, 10) : 0;
    } catch {
      return 0;
    }
  });

  // Check if remember me session is active
  useEffect(() => {
    try {
      const stored = localStorage.getItem('towncrier_admin_session');
      if (stored) {
        const session = JSON.parse(stored);
        if (session.authenticated && session.token === AUTH_TOKEN_SIGNATURE) {
          const expiresAt = session.expiresAt ? new Date(session.expiresAt).getTime() : 0;
          if (!session.expiresAt || expiresAt > Date.now()) {
            navigate('/admin');
          }
        }
      }
    } catch {
      // ignore
    }
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (lockoutUntil && lockoutUntil > Date.now()) {
      const remainingSec = Math.ceil((lockoutUntil - Date.now()) / 1000);
      setError(`Too many failed attempts. Admin access is locked for ${remainingSec}s for security.`);
      return;
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    if (!cleanEmail || !cleanPassword) {
      setError('Please provide both your administrator email and passphrase.');
      return;
    }

    setIsLoading(true);

    try {
      const res = await authenticateAdmin(cleanEmail, cleanPassword);

      if (res.success && res.admin) {
        // Reset counters on success
        setFailedAttempts(0);
        setLockoutUntil(0);
        try {
          sessionStorage.removeItem('tc_admin_failed_attempts');
          sessionStorage.removeItem('tc_admin_lockout_until');
        } catch {}

        const durationDays = rememberMe ? 30 : 1;
        const expiresAt = new Date(Date.now() + durationDays * 24 * 60 * 60 * 1000).toISOString();

        const sessionPayload = JSON.stringify({
          authenticated: true,
          token: AUTH_TOKEN_SIGNATURE,
          email: res.admin.email,
          name: res.admin.name,
          role: res.admin.role || 'admin',
          rememberMe,
          expiresAt,
          loggedInAt: new Date().toISOString(),
        });

        localStorage.setItem('towncrier_admin_session', sessionPayload);
        navigate('/admin');
      } else {
        const nextAttempts = failedAttempts + 1;
        setFailedAttempts(nextAttempts);
        try {
          sessionStorage.setItem('tc_admin_failed_attempts', nextAttempts.toString());
        } catch {}

        if (nextAttempts >= 5) {
          const lockTime = Date.now() + 15 * 60 * 1000;
          setLockoutUntil(lockTime);
          try {
            sessionStorage.setItem('tc_admin_lockout_until', lockTime.toString());
          } catch {}
          setError('Too many failed administrator login attempts. Access is locked for 15 minutes.');
        } else {
          setError(`Invalid administrator credentials. Access restricted. (${5 - nextAttempts} attempts remaining)`);
        }
      }
    } catch (err: any) {
      setError(err?.message || 'Authentication error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-ink flex items-center justify-center p-3 sm:p-6 md:p-8 selection:bg-crier selection:text-white">
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-25">
        <div className="absolute -top-[30%] -left-[15%] w-[65vw] h-[65vw] rounded-full bg-crier/15 blur-[160px]" />
        <div className="absolute -bottom-[30%] -right-[15%] w-[60vw] h-[60vw] rounded-full bg-amber-600/10 blur-[160px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-4xl overflow-hidden rounded-[28px] sm:rounded-[36px] bg-paperwhite text-ink shadow-2xl border border-white/10 grid grid-cols-1 md:grid-cols-12 my-auto"
      >
        {/* Left Editorial Panel with Gangan Mascot */}
        <div className="md:col-span-5 bg-ink p-6 sm:p-8 md:p-12 text-canvas flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-crier/20 blur-3xl pointer-events-none" />
          
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white/10 text-canvas">
                <TowncrierMark className="h-5 w-5 sm:h-6 sm:w-6 text-crier" live />
              </span>
              <span className="font-tight text-lg sm:text-xl font-bold tracking-tight text-canvas">
                Towncrier
              </span>
            </div>

            <div className="mt-5 sm:mt-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 sm:px-3 sm:py-1 font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-criersoft font-semibold">
                <LockIcon className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> Curatorial Console
              </span>
              <h2 className="mt-2.5 sm:mt-4 font-tight text-2xl sm:text-3xl font-bold leading-tight tracking-tight text-canvas md:text-4xl">
                Stories that echo.
              </h2>
              <p className="mt-2 sm:mt-3 font-serif italic text-canvas/70 text-xs sm:text-sm md:text-base hidden xs:block">
                "Curating the archives, directing the investigations, and keeping the drums loud."
              </p>
            </div>
          </div>

          {/* Gangan Talking Drum Character */}
          <div className="my-4 sm:my-8 flex flex-col items-center justify-center relative">
            <div className="relative">
              <motion.div
                animate={{ rotate: [-2, 2, -2] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              >
                <div className="hidden sm:block">
                  <Gangan size={120} mood="excited" />
                </div>
                <div className="sm:hidden">
                  <Gangan size={80} mood="excited" />
                </div>
              </motion.div>
              <div className="absolute -inset-4 rounded-full border border-crier/20 animate-ping pointer-events-none opacity-40" />
            </div>
            <p className="mt-2 sm:mt-4 text-[10px] sm:text-xs font-mono uppercase tracking-widest text-canvas/40 flex items-center gap-1.5">
              <SparklesIcon className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-crier" /> Gangan is listening
            </p>
          </div>

          <div className="border-t border-white/10 pt-3 text-[10px] sm:text-xs text-canvas/40 flex items-center justify-between">
            <span>Admin Gateway v2.5</span>
            <span>Server Authenticated</span>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="md:col-span-7 p-6 sm:p-8 md:p-12 flex flex-col justify-center bg-paperwhite">
          <div>
            <h1 className="font-tight text-2xl sm:text-3xl font-bold tracking-tight text-ink md:text-4xl">
              Curator Login
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-stone">
              Sign in with your administrator account to access the dashboard.
            </p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 flex items-start gap-2.5 rounded-2xl bg-rose-50 border border-rose-200/80 p-3.5 text-xs text-rose-700 font-medium"
            >
              <ShieldAlertIcon className="h-4 w-4 shrink-0 text-rose-600 mt-0.5" />
              <span>{error}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone mb-1.5 pl-1">
                Admin Email
              </label>
              <div className="flex items-center gap-3 rounded-2xl bg-canvas border border-hair px-4 py-3 focus-within:ring-2 focus-within:ring-crier transition-all">
                <MailIcon className="h-4 w-4 text-stone shrink-0" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="example@gmail.com"
                  className="w-full bg-transparent text-sm text-ink placeholder:text-stone/40 focus:outline-none font-medium"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone mb-1.5 pl-1">
                Secret Passphrase
              </label>
              <div className="flex items-center gap-3 rounded-2xl bg-canvas border border-hair px-4 py-3 focus-within:ring-2 focus-within:ring-crier transition-all">
                <KeyRoundIcon className="h-4 w-4 text-stone shrink-0" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="••••••••••••"
                  className="w-full bg-transparent text-sm text-ink placeholder:text-stone/40 focus:outline-none font-medium"
                  autoComplete="current-password"
                  required
                />
                {/* Working Eye Icon Toggle */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-stone hover:text-ink transition-colors p-1"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOffIcon className="h-4 w-4" />
                  ) : (
                    <EyeIcon className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Functional Remember Me */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2.5 text-xs font-medium text-stone hover:text-ink cursor-pointer select-none transition-colors">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-hair text-crier focus:ring-crier/20 accent-crier"
                />
                <span>Remember me on this browser (30 days)</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="mt-6 flex w-full items-center justify-between rounded-full bg-ink py-2.5 pl-6 pr-2.5 text-sm font-semibold text-canvas transition-all hover:bg-stone/90 active:scale-[0.99] disabled:opacity-75 shadow-lg shadow-black/10"
            >
              {isLoading ? 'Verifying…' : 'Enter Curator Console'}
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-crier text-white">
                {isLoading ? <Loader2Icon className="h-4 w-4 animate-spin" /> : <ArrowRightIcon className="h-4 w-4" />}
              </span>
            </button>
          </form>

          <div className="mt-8 border-t border-hair/60 pt-4 text-center">
            <p className="text-[11px] text-stone">
              Admin accounts verified by the server · SHA-256 protected
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
