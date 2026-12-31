import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { EyeIcon, EyeOffIcon, XIcon } from 'lucide-react';
import * as neonAuth from '../lib/neonAuth';
import { TowncrierMark } from '../components/brand/TowncrierLogo';
import { apiRequest, userMessage } from '../lib/api';
import { syncUserProfileToDb, addSubscriber } from '../lib/data';

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  created_at?: string;
}

export type AdminRole = 'admin' | 'super_admin';

const REFERRAL_CODE_KEY = 'towncrier_referral_code';

function toUserProfile(u: neonAuth.AuthUser): UserProfile {
  return {
    id: u.id,
    email: u.email || '',
    name: u.name || u.email?.split('@')[0] || 'Storyteller',
    avatar_url: u.image || `https://api.dicebear.com/7.x/bottts/svg?seed=${u.id}`,
    created_at: u.createdAt,
  };
}

type SignUpResult = { error: Error | null; needsVerification?: boolean };

interface AuthContextType {
  user: UserProfile | null;
  adminRole: AdminRole | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, pass: string) => Promise<SignUpResult>;
  signUpWithEmail: (email: string, pass: string, name: string) => Promise<SignUpResult>;
  verifyEmail: (email: string, code: string) => Promise<{ error: Error | null }>;
  resendVerification: (email: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  openAuthModal: (mode?: 'signin' | 'signup') => void;
  closeAuthModal: () => void;
  isAuthModalOpen: boolean;
  authModalMode: 'signin' | 'signup';
}

const AuthContext = createContext<AuthContextType | null>(null);

function asError(e: unknown, fallback: string): Error {
  return new Error(userMessage(e, fallback));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [adminRole, setAdminRole] = useState<AdminRole | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup'>('signin');
  const [showSignedOut, setShowSignedOut] = useState(false);

  // The server creates the profile, credits any referral and sends the welcome email on first sync.
  // The user is exposed only after the profile exists, so token and story loads never race its creation.
  const applySignedInUser = async (profile: UserProfile) => {
    try {
      await syncUserProfileToDb({
        id: profile.id,
        name: profile.name,
        avatar_url: profile.avatar_url,
        referred_by: localStorage.getItem(REFERRAL_CODE_KEY) || null,
      });
      const me = await apiRequest<{ admin_role: AdminRole | null }>('/api/me/');
      setAdminRole(me.admin_role);
    } catch (err) {
      console.error('Signed-in setup failed:', err);
    } finally {
      setUser(profile);
    }
  };

  useEffect(() => {
    localStorage.removeItem('towncrier_local_user');

    try {
      const refCode = new URLSearchParams(window.location.search).get('ref');
      if (refCode) localStorage.setItem(REFERRAL_CODE_KEY, refCode.trim().toUpperCase());
    } catch {}

    neonAuth
      .getSessionUser()
      .then(async (sessionUser) => {
        if (sessionUser) {
          await applySignedInUser(toUserProfile(sessionUser));
        } else if (localStorage.getItem(REFERRAL_CODE_KEY)) {
          setTimeout(() => openAuthModal('signup'), 600);
        }
      })
      .catch((e) => console.error('Auth session check failed:', e))
      .finally(() => setLoading(false));
  }, []);

  const signInWithGoogle = async () => {
    const targetPath = window.location.pathname.startsWith('/studio')
      ? '/studio'
      : window.location.pathname === '/'
      ? ''
      : window.location.pathname;
    await neonAuth.signInWithGoogle(`${window.location.origin}${targetPath}`);
  };

  const signInWithEmail = async (email: string, pass: string): Promise<SignUpResult> => {
    try {
      const signedIn = await neonAuth.signInWithPassword(email, pass);
      await applySignedInUser(toUserProfile(signedIn));
      closeAuthModal();
      return { error: null };
    } catch (e) {
      // Neon Auth refuses unverified accounts and emails them a fresh code.
      if (e instanceof neonAuth.AuthError && e.code === 'EMAIL_NOT_VERIFIED') {
        return { error: null, needsVerification: true };
      }
      return { error: asError(e, "We couldn't sign you in. Please try again.") };
    }
  };

  const signUpWithEmail = async (email: string, pass: string, name: string): Promise<SignUpResult> => {
    try {
      await neonAuth.signUpWithPassword(
        email,
        pass,
        name || email.split('@')[0],
        `https://api.dicebear.com/7.x/bottts/svg?seed=${email}`
      );
      return { error: null, needsVerification: true };
    } catch (e) {
      return { error: asError(e, "We couldn't create your account. Please try again.") };
    }
  };

  const verifyEmail = async (email: string, code: string) => {
    try {
      const verified = await neonAuth.verifyEmailOtp(email, code);
      await applySignedInUser(toUserProfile(verified));
      return { error: null };
    } catch (e) {
      return { error: asError(e, "We couldn't confirm that code. Please try again.") };
    }
  };

  const resendVerification = async (email: string) => {
    try {
      await neonAuth.sendVerificationOtp(email);
      return { error: null };
    } catch (e) {
      return { error: asError(e, "We couldn't send a new code. Please try again.") };
    }
  };

  useEffect(() => {
    if (!showSignedOut) return;
    const timer = setTimeout(() => setShowSignedOut(false), 3000);
    return () => clearTimeout(timer);
  }, [showSignedOut]);

  const signOut = async () => {
    try {
      await neonAuth.signOut();
      setShowSignedOut(true);
    } finally {
      setUser(null);
      setAdminRole(null);
    }
  };

  const openAuthModal = (mode: 'signin' | 'signup' = 'signin') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => setIsAuthModalOpen(false);

  return (
    <AuthContext.Provider
      value={{
        user,
        adminRole,
        loading,
        signInWithGoogle,
        signInWithEmail,
        signUpWithEmail,
        verifyEmail,
        resendVerification,
        signOut,
        openAuthModal,
        closeAuthModal,
        isAuthModalOpen,
        authModalMode,
      }}
    >
      {children}
      {/* The live region stays mounted so screen readers announce the text when it appears. */}
      <div role="status" aria-live="polite" className="fixed right-4 top-4 z-[9999]">
        {showSignedOut && (
          <p className="whitespace-nowrap rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white shadow-2xl">
            You're signed out.
          </p>
        )}
      </div>
      {isAuthModalOpen && (
        <AuthModal
          mode={authModalMode}
          onClose={closeAuthModal}
          onGoogle={signInWithGoogle}
          onEmailSignIn={signInWithEmail}
          onEmailSignUp={signUpWithEmail}
          onVerify={verifyEmail}
          onResend={resendVerification}
        />
      )}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}

// ─── Auth Modal ───────────────────────────────────────────────────────────────
function PasswordField({
  value,
  onChange,
  placeholder = '••••••••',
  label,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  label: string;
}) {
  const [show, setShow] = useState(false);

  return (
    <div>
      <label className="block text-xs font-semibold text-stone mb-1.5">{label}</label>
      <div className="relative">
        <input
          type={show ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required
          className="w-full rounded-xl border border-hair bg-canvas/50 px-4 py-2.5 pr-11 text-sm text-ink placeholder:text-stone/40 focus:border-crier focus:bg-white focus:outline-none focus:ring-1 focus:ring-crier transition-colors"
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone hover:text-ink transition-colors"
          tabIndex={-1}
          aria-label={show ? 'Hide password' : 'Show password'}
        >
          {show ? (
            <EyeOffIcon className="h-4 w-4" />
          ) : (
            <EyeIcon className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
}

// ─── Auth Modal with Neon Auth email-code verification ─────────────────────────
function AuthModal({
  mode: initialMode,
  onClose,
  onGoogle,
  onEmailSignIn,
  onEmailSignUp,
  onVerify,
  onResend,
}: {
  mode: 'signin' | 'signup';
  onClose: () => void;
  onGoogle: () => Promise<void>;
  onEmailSignIn: (email: string, pass: string) => Promise<SignUpResult>;
  onEmailSignUp: (email: string, pass: string, name: string) => Promise<SignUpResult>;
  onVerify: (email: string, code: string) => Promise<{ error: Error | null }>;
  onResend: (email: string) => Promise<{ error: Error | null }>;
}) {
  const [mode, setMode] = useState<'signin' | 'signup' | 'forgot' | 'verify_otp'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [referralCode, setReferralCode] = useState(() => {
    try {
      return localStorage.getItem(REFERRAL_CODE_KEY) || '';
    } catch {
      return '';
    }
  });

  const [otpCode, setOtpCode] = useState('');
  const [pendingOtp, setPendingOtp] = useState<{ email: string } | null>(null);

  const [rememberMe, setRememberMe] = useState(true);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);
  const [forgotCooldown, setForgotCooldown] = useState(0);

  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => setResendCooldown((c) => c - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCooldown]);

  useEffect(() => {
    if (forgotCooldown > 0) {
      const timer = setTimeout(() => setForgotCooldown((c) => c - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [forgotCooldown]);

  const switchMode = (m: 'signin' | 'signup' | 'forgot' | 'verify_otp') => {
    setMode(m);
    setErrorMsg('');
    setSuccessMsg('');
  };

  const startVerification = (forEmail: string) => {
    setPendingOtp({ email: forEmail });
    setOtpCode('');
    setResendCooldown(30);
    switchMode('verify_otp');
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setErrorMsg('Please enter your email address.');
      return;
    }
    if (forgotCooldown > 0) {
      setErrorMsg(`You can ask for another link in ${forgotCooldown} seconds.`);
      return;
    }
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      await neonAuth.requestPasswordReset(email.trim(), `${window.location.origin}/reset-password`);
      setSuccessMsg(`If there's an account for ${email}, we've sent it a link to reset your password. Check your inbox, and your spam folder just in case.`);
      setForgotCooldown(60);
    } catch (err: any) {
      setErrorMsg(userMessage(err, "We couldn't send the reset link. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (!pendingOtp?.email || resendCooldown > 0) return;
    setLoading(true);
    setErrorMsg('');
    const { error } = await onResend(pendingOtp.email);
    if (error) {
      setErrorMsg(error.message);
    } else {
      setSuccessMsg('We sent you a new code. Check your inbox.');
      setResendCooldown(30);
    }
    setLoading(false);
  };

  const handleVerifyOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingOtp) {
      setErrorMsg('Something went wrong with this sign-up. Please start again.');
      return;
    }
    const cleanCode = otpCode.replace(/\D/g, '').trim();
    if (cleanCode.length !== 6) {
      setErrorMsg('Please enter all 6 digits of the code.');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    const { error } = await onVerify(pendingOtp.email, cleanCode);
    setLoading(false);
    if (error) {
      setErrorMsg(error.message || "That code isn't right. Check the email we sent and try again.");
      return;
    }
    if (marketingConsent) {
      addSubscriber(pendingOtp.email).catch((err) => console.error('Newsletter signup failed:', err));
    }
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorMsg('Please enter your email and password.');
      return;
    }

    if (mode === 'signup' && !acceptedTerms) {
      setErrorMsg('Please agree to the Terms of Service and Privacy Policy to continue.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      localStorage.setItem('towncrier_remember_me', rememberMe ? 'true' : 'false');
    } catch {}

    if (mode === 'signup') {
      try {
        if (referralCode.trim()) localStorage.setItem(REFERRAL_CODE_KEY, referralCode.trim().toUpperCase());
      } catch {}
      const { error, needsVerification } = await onEmailSignUp(email.trim(), password, name.trim());
      setLoading(false);
      if (error) {
        setErrorMsg(error.message || "We couldn't create your account. Please try again.");
      } else if (needsVerification) {
        startVerification(email.trim());
      }
      return;
    }

    const { error, needsVerification } = await onEmailSignIn(email.trim(), password);
    setLoading(false);
    if (error) {
      setErrorMsg(error.message || "That email and password don't match. Please try again.");
    } else if (needsVerification) {
      startVerification(email.trim());
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-3xl bg-white p-7 sm:p-9 text-ink shadow-[0_24px_80px_rgba(0,0,0,0.22)] border border-hair">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full p-2 text-stone hover:bg-canvas hover:text-ink transition-colors"
          aria-label="Close"
        >
          <XIcon className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <TowncrierMark className="h-8 w-8 text-crier mb-3" />
          <h2 className="font-tight text-2xl font-bold text-ink leading-tight">
            {mode === 'verify_otp'
              ? 'Verify your email'
              : mode === 'forgot'
              ? 'Reset your password'
              : mode === 'signup'
              ? 'Create your account'
              : 'Welcome back'}
          </h2>
          <p className="mt-1 text-sm text-stone">
            {mode === 'verify_otp'
              ? `We sent a 6-digit confirmation code to ${pendingOtp?.email || email}. Enter it below.`
              : mode === 'forgot'
              ? "Enter the email you signed up with and we'll send you a link to reset your password."
              : mode === 'signup'
              ? 'Save drafts, publish stories, and earn 2 free starter tokens.'
              : 'Sign in to access your drafts, stories, and token balance.'}
          </p>
        </div>

        {/* Referral Invited Notice */}
        {mode === 'signup' && referralCode && (
          <div className="mb-4 flex items-center gap-2 rounded-2xl bg-emerald-50 border border-emerald-200 px-3.5 py-2 text-xs text-emerald-800">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-white font-bold text-[10px] shrink-0">🎁</span>
            <span className="font-medium">
              A friend invited you. Sign up to get your <strong>2 free story tokens</strong>.
            </span>
          </div>
        )}

        {/* MODE: VERIFY OTP */}
        {mode === 'verify_otp' ? (
          <div className="space-y-4">
            {errorMsg && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-600">
                {errorMsg}
              </div>
            )}
            {successMsg && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800">
                {successMsg}
              </div>
            )}

            <form onSubmit={handleVerifyOtpSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone mb-1.5 font-mono uppercase tracking-wider">
                  6-Digit Confirmation Code
                </label>
                <input
                  type="text"
                  maxLength={6}
                  autoFocus
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="••••••"
                  required
                  className="w-full text-center tracking-[12px] font-mono text-2xl font-bold rounded-2xl border border-hair bg-canvas/50 px-4 py-3 text-ink placeholder:text-stone/30 focus:border-crier focus:bg-white focus:outline-none focus:ring-2 focus:ring-crier/20 transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={loading || otpCode.length !== 6}
                className="w-full rounded-full bg-crier py-3 text-sm font-bold text-white shadow-md hover:bg-crierdeep transition-all active:scale-[0.99] disabled:opacity-50"
              >
                {loading ? 'Checking code…' : 'Confirm email'}
              </button>
            </form>

            <div className="flex items-center justify-between text-xs text-stone pt-2 border-t border-hair">
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={loading || resendCooldown > 0}
                className="font-semibold text-crier hover:underline disabled:opacity-50"
              >
                {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend code'}
              </button>
              <button
                type="button"
                onClick={() => switchMode('signup')}
                className="hover:underline"
              >
                Edit email
              </button>
            </div>
          </div>
        ) : mode === 'forgot' ? (
          <div>
            {errorMsg && (
              <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-600">
                {errorMsg}
              </div>
            )}
            {successMsg && (
              <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800 leading-relaxed">
                {successMsg}
              </div>
            )}

            {!successMsg ? (
              <form onSubmit={handleForgotPassword} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-stone mb-1.5">
                    Account email address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    required
                    className="w-full rounded-xl border border-hair bg-canvas/50 px-4 py-2.5 text-sm text-ink placeholder:text-stone/40 focus:border-crier focus:bg-white focus:outline-none focus:ring-1 focus:ring-crier transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-2 w-full rounded-full bg-crier py-3 text-sm font-bold text-white shadow-md hover:bg-crierdeep transition-all active:scale-[0.99] disabled:opacity-50"
                >
                  {loading ? 'Sending link…' : 'Send reset link'}
                </button>
              </form>
            ) : null}

            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={() => switchMode('signin')}
                className="text-xs font-semibold text-crier hover:underline"
              >
                ← Return to Sign In
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Google */}
            <button
              onClick={() =>
                Promise.resolve(onGoogle()).catch((err) =>
                  setErrorMsg(userMessage(err, "We couldn't open Google sign-in. Please try again."))
                )
              }
              type="button"
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-hair bg-white py-2.5 text-sm font-semibold text-ink shadow-sm transition-all hover:bg-canvas hover:border-stone/30 active:scale-[0.99]"
            >
              <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z" />
                <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z" />
                <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12 0 14.5s.7 4.8 1.9 7.2l3.7-2.9z" />
                <path fill="#34A853" d="M12 23.5c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16.5C3.7 20.2 7.5 23.5 12 23.5z" />
              </svg>
              <span>Continue with Google</span>
            </button>

            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-hair" />
              <span className="text-[11px] uppercase tracking-widest text-stone/60 font-semibold">or</span>
              <div className="h-px flex-1 bg-hair" />
            </div>

            {errorMsg && (
              <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-600">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="block text-xs font-semibold text-stone mb-1.5">
                    Your name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Chinua Achebe"
                    className="w-full rounded-xl border border-hair bg-canvas/50 px-4 py-2.5 text-sm text-ink placeholder:text-stone/40 focus:border-crier focus:bg-white focus:outline-none focus:ring-1 focus:ring-crier transition-colors"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-stone mb-1.5">
                  Email address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  required
                  className="w-full rounded-xl border border-hair bg-canvas/50 px-4 py-2.5 text-sm text-ink placeholder:text-stone/40 focus:border-crier focus:bg-white focus:outline-none focus:ring-1 focus:ring-crier transition-colors"
                />
              </div>

              <PasswordField
                label="Password"
                value={password}
                onChange={setPassword}
              />

              {mode === 'signup' && (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold text-stone">
                      Referral code (optional)
                    </label>
                    {referralCode && (
                      <span className="text-[10px] font-mono font-bold text-emerald-600 uppercase">
                        ✓ Code Applied
                      </span>
                    )}
                  </div>
                  <input
                    type="text"
                    value={referralCode}
                    onChange={(e) => setReferralCode(e.target.value.toUpperCase().trim())}
                    placeholder="e.g. 8F33DB40"
                    className="w-full rounded-xl border border-hair bg-canvas/50 px-4 py-2 text-xs font-mono uppercase text-ink placeholder:text-stone/40 focus:border-crier focus:bg-white focus:outline-none focus:ring-1 focus:ring-crier transition-colors"
                  />
                </div>
              )}

              {mode === 'signup' && (
                <div className="space-y-3 pt-1">
                  {/* Mandatory Terms & Privacy Checkbox */}
                  <label className="flex items-start gap-2.5 cursor-pointer text-xs text-stone select-none leading-relaxed">
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(e) => setAcceptedTerms(e.target.checked)}
                      required
                      className="mt-0.5 rounded border-hair text-crier focus:ring-crier h-4 w-4 shrink-0 accent-crier"
                    />
                    <span>
                      I agree to the{' '}
                      <a href="/terms" target="_blank" rel="noopener noreferrer" className="text-crier underline font-medium hover:text-crierdeep">
                        Terms of Service
                      </a>{' '}
                      and acknowledge the{' '}
                      <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-crier underline font-medium hover:text-crierdeep">
                        Privacy Policy
                      </a>
                      . <span className="text-rose-500">*</span>
                    </span>
                  </label>

                  {/* Optional Marketing Consent Checkbox */}
                  <label className="flex items-start gap-2.5 cursor-pointer text-xs text-stone select-none leading-relaxed">
                    <input
                      type="checkbox"
                      checked={marketingConsent}
                      onChange={(e) => setMarketingConsent(e.target.checked)}
                      className="mt-0.5 rounded border-hair text-crier focus:ring-crier h-4 w-4 shrink-0 accent-crier"
                    />
                    <span>
                      Send me new stories and the occasional newsletter. You can unsubscribe anytime.
                    </span>
                  </label>
                </div>
              )}

              {mode === 'signin' && (
                <div className="flex items-center justify-between text-xs pt-1">
                  <label className="flex items-center gap-1.5 cursor-pointer text-stone select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-hair text-crier focus:ring-crier h-3.5 w-3.5"
                    />
                    <span>Remember me</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => switchMode('forgot')}
                    className="font-semibold text-crier hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              <button
                type="submit"
                disabled={loading || (mode === 'signup' && !acceptedTerms)}
                className="mt-2 w-full rounded-full bg-crier py-3 text-sm font-bold text-white shadow-md hover:bg-crierdeep transition-all active:scale-[0.99] disabled:opacity-50"
              >
                {loading
                  ? 'Please wait…'
                  : mode === 'signup'
                  ? 'Create account'
                  : 'Sign In'}
              </button>
            </form>

            <p className="mt-5 text-center text-xs text-stone">
              {mode === 'signup' ? (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('signin')}
                    className="font-semibold text-crier hover:underline"
                  >
                    Sign in
                  </button>
                </>
              ) : (
                <>
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('signup')}
                    className="font-semibold text-crier hover:underline"
                  >
                    Create one free
                  </button>
                </>
              )}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
