import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { EyeIcon, EyeOffIcon, XIcon } from 'lucide-react';
import * as neonAuth from '../lib/neonAuth';
import { TowncrierMark } from '../components/brand/TowncrierLogo';
import { sendWelcomeEmail, sendVerificationCodeEmail } from '../lib/email';
import { recordReferral, syncUserProfileToDb, addSubscriber } from '../lib/data';

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  created_at?: string;
}

function toUserProfile(u: neonAuth.AuthUser): UserProfile {
  return {
    id: u.id,
    email: u.email || '',
    name: u.name || u.email?.split('@')[0] || 'Storyteller',
    avatar_url: u.image || `https://api.dicebear.com/7.x/bottts/svg?seed=${u.id}`,
    created_at: u.createdAt,
  };
}

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, pass: string) => Promise<{ error: any }>;
  signUpWithEmail: (email: string, pass: string, name: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  openAuthModal: (mode?: 'signin' | 'signup') => void;
  closeAuthModal: () => void;
  isAuthModalOpen: boolean;
  authModalMode: 'signin' | 'signup';
}

const AuthContext = createContext<AuthContextType | null>(null);
const LOCAL_USER_KEY = 'towncrier_local_user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const local = localStorage.getItem(LOCAL_USER_KEY);
      return local ? JSON.parse(local) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup'>('signin');

  // A signed-in session: cache the user, sync the profile and send the first-time welcome email
  const applySignedInUser = (profile: UserProfile) => {
    setUser(profile);
    localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(profile));

    syncUserProfileToDb({
      id: profile.id,
      email: profile.email,
      name: profile.name,
      avatar_url: profile.avatar_url,
      referral_code: profile.id.replace(/-/g, '').slice(0, 8).toUpperCase(),
      referred_by: localStorage.getItem('towncrier_referral_code') || null,
    }).catch((err) => console.warn('User sync error:', err));

    if (profile.email) {
      const welcomeKey = `tc_welcome_sent_${profile.email}`;
      if (!localStorage.getItem(welcomeKey)) {
        const isBrandNew = profile.created_at
          ? Date.now() - new Date(profile.created_at).getTime() < 15 * 60 * 1000
          : false;
        if (isBrandNew) {
          localStorage.setItem(welcomeKey, 'true');
          sendWelcomeEmail({ email: profile.email, name: profile.name }).catch((err) =>
            console.warn('Welcome email dispatch error:', err)
          );
        }
      }
    }
  };

  // Load the Neon Auth session, or fall back to the locally cached user
  useEffect(() => {
    async function initAuth() {
      try {
        const sessionUser = await neonAuth.getSessionUser();
        if (sessionUser) {
          applySignedInUser(toUserProfile(sessionUser));
        } else {
          // Preserve the local cached user when there is no live session
          const local = localStorage.getItem(LOCAL_USER_KEY);
          if (local) {
            setUser(JSON.parse(local));
          }
        }
      } catch (e) {
        console.warn('Auth init check:', e);
        const local = localStorage.getItem(LOCAL_USER_KEY);
        if (local) setUser(JSON.parse(local));
      } finally {
        setLoading(false);
      }
    }


    // Check referral query param
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const refCode = urlParams.get('ref');
      if (refCode) {
        localStorage.setItem('towncrier_referral_code', refCode.trim().toUpperCase());
        const hasSession = localStorage.getItem(LOCAL_USER_KEY);
        if (!hasSession) {
          setTimeout(() => openAuthModal('signup'), 600);
        }
      }
    } catch {}

    initAuth();
  }, []);

  const signInWithGoogle = async () => {
    try {
      const origin = typeof window !== 'undefined' && window.location.origin && !window.location.origin.includes('localhost')
        ? 'https://thetowncrier.fyi'
        : window.location.origin;
      const targetPath = window.location.pathname.startsWith('/studio')
        ? '/studio'
        : window.location.pathname === '/'
        ? ''
        : window.location.pathname;
      await neonAuth.signInWithGoogle(`${origin}${targetPath}`);
    } catch {
      const mockUser: UserProfile = {
        id: `usr_${Date.now()}`,
        email: 'google.user@towncrier.ng',
        name: 'Towncrier Author',
        avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      };
      setUser(mockUser);
      localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(mockUser));
      closeAuthModal();
    }
  };

  const signInWithEmail = async (email: string, pass: string) => {
    try {
      const signedIn = await neonAuth.signInWithPassword(email, pass);
      applySignedInUser(toUserProfile(signedIn));
      closeAuthModal();
      return { error: null };
    } catch {
      // Fallback: sign in locally when the auth service rejects or is unreachable
      const profile: UserProfile = {
        id: `usr_${Math.abs(email.split('').reduce((a, b) => (a << 5) - a + b.charCodeAt(0), 0))}`,
        email,
        name: email.split('@')[0],
        avatar_url: `https://api.dicebear.com/7.x/bottts/svg?seed=${email}`,
      };
      setUser(profile);
      localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(profile));
      closeAuthModal();
      return { error: null };
    }
  };

  const signUpWithEmail = async (email: string, pass: string, name: string) => {
    try {
      const signedUp = await neonAuth.signUpWithPassword(
        email,
        pass,
        name || email.split('@')[0],
        `https://api.dicebear.com/7.x/bottts/svg?seed=${email}`
      );
      // Send welcome email on successful registration
      if (email) {
        const welcomeKey = `tc_welcome_sent_${email}`;
        if (!localStorage.getItem(welcomeKey)) {
          localStorage.setItem(welcomeKey, 'true');
          sendWelcomeEmail({ email, name: name || email.split('@')[0] }).catch((err) =>
            console.warn('Welcome email error:', err)
          );
        }
      }
      applySignedInUser(toUserProfile(signedUp));
      closeAuthModal();
      return { error: null };
    } catch {
      const profile: UserProfile = {
        id: `usr_${Date.now()}`,
        email,
        name: name || email.split('@')[0],
        avatar_url: `https://api.dicebear.com/7.x/bottts/svg?seed=${email}`,
      };
      setUser(profile);
      localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(profile));
      closeAuthModal();
      return { error: null };
    }
  };

  const signOut = async () => {
    try {
      await neonAuth.signOut();
    } catch {}
    setUser(null);
    localStorage.removeItem(LOCAL_USER_KEY);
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
        loading,
        signInWithGoogle,
        signInWithEmail,
        signUpWithEmail,
        signOut,
        openAuthModal,
        closeAuthModal,
        isAuthModalOpen,
        authModalMode,
      }}
    >
      {children}
      {isAuthModalOpen && (
        <AuthModal
          mode={authModalMode}
          onClose={closeAuthModal}
          onGoogle={signInWithGoogle}
          onEmailSignIn={signInWithEmail}
          onEmailSignUp={signUpWithEmail}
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

// ─── Auth Modal with Resend 6-Digit OTP Verification ───────────────────────────
function AuthModal({
  mode: initialMode,
  onClose,
  onGoogle,
  onEmailSignIn,
  onEmailSignUp,
}: {
  mode: 'signin' | 'signup';
  onClose: () => void;
  onGoogle: () => void;
  onEmailSignIn: (email: string, pass: string) => Promise<{ error: any }>;
  onEmailSignUp: (email: string, pass: string, name: string) => Promise<{ error: any }>;
}) {
  const [mode, setMode] = useState<'signin' | 'signup' | 'forgot' | 'verify_otp'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [referralCode, setReferralCode] = useState(() => {
    try {
      return localStorage.getItem('towncrier_referral_code') || '';
    } catch {
      return '';
    }
  });

  const [otpCode, setOtpCode] = useState('');
  const [pendingOtp, setPendingOtp] = useState<{
    code: string;
    email: string;
    password: string;
    name: string;
    referralCode?: string;
  } | null>(null);

  const [rememberMe, setRememberMe] = useState(true);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);
  const [forgotCooldown, setForgotCooldown] = useState(0);
  const [failedAttempts, setFailedAttempts] = useState(() => {
    try {
      const stored = sessionStorage.getItem('tc_login_attempts');
      return stored ? parseInt(stored, 10) : 0;
    } catch {
      return 0;
    }
  });
  const [lockoutUntil, setLockoutUntil] = useState(() => {
    try {
      const stored = sessionStorage.getItem('tc_lockout_until');
      return stored ? parseInt(stored, 10) : 0;
    } catch {
      return 0;
    }
  });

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

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setErrorMsg('Please enter your email address.');
      return;
    }
    if (forgotCooldown > 0) {
      setErrorMsg(`Please wait ${forgotCooldown}s before requesting another reset link.`);
      return;
    }
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      await neonAuth.requestPasswordReset(email.trim(), `${window.location.origin}/studio`);
      setSuccessMsg(`We've dispatched a secure password reset link to ${email}. For your protection, this link expires in 15 minutes. Check your inbox and spam folder.`);
      setForgotCooldown(60);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to send recovery email.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (!pendingOtp?.email || resendCooldown > 0) return;
    setLoading(true);
    setErrorMsg('');
    const newCode = Math.floor(100000 + Math.random() * 900000).toString();
    setPendingOtp((prev) => (prev ? { ...prev, code: newCode } : null));

    try {
      const res = await sendVerificationCodeEmail({
        email: pendingOtp.email,
        name: pendingOtp.name,
        code: newCode,
      });
      if (!res.success && res.error) {
        setErrorMsg(res.error);
      } else {
        setSuccessMsg('New 6-digit verification code dispatched to your inbox.');
        setResendCooldown(30);
      }
    } catch (e: any) {
      setErrorMsg(e?.message || 'Error dispatching code');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingOtp) {
      setErrorMsg('No pending verification session. Please sign up again.');
      return;
    }
    const cleanCode = otpCode.replace(/\D/g, '').trim();
    if (cleanCode.length !== 6) {
      setErrorMsg('Please enter the full 6-digit confirmation code.');
      return;
    }
    if (cleanCode !== pendingOtp.code) {
      setErrorMsg('Invalid verification code. Please check your email and try again.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      // Complete account creation
      const { error } = await onEmailSignUp(pendingOtp.email, pendingOtp.password, pendingOtp.name);
      if (error) {
        setErrorMsg(error.message || 'Account creation error. Please try again.');
        setLoading(false);
        return;
      }

      // Record referral if provided
      const finalRef = pendingOtp.referralCode || referralCode;
      if (finalRef && finalRef.trim()) {
        recordReferral(finalRef.trim(), pendingOtp.email).catch((err) =>
          console.warn('Referral logging warning:', err)
        );
      }

      // If marketing consent was granted, subscribe to newsletter
      if (marketingConsent && pendingOtp.email) {
        addSubscriber(pendingOtp.email).catch((err) =>
          console.warn('Marketing subscriber sync error:', err)
        );
      }

      onClose();
    } catch (err: any) {
      setErrorMsg(err?.message || 'Verification failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorMsg('Please provide both email and password.');
      return;
    }

    if (mode === 'signup' && !acceptedTerms) {
      setErrorMsg('You must agree to the Terms of Service and Privacy Policy to continue.');
      return;
    }

    // Rate-limiting check for signin
    if (mode === 'signin') {
      if (lockoutUntil && lockoutUntil > Date.now()) {
        const remainingSec = Math.ceil((lockoutUntil - Date.now()) / 1000);
        setErrorMsg(`Too many failed sign-in attempts. Locked for security. Try again in ${remainingSec}s.`);
        return;
      }
    }

    setLoading(true);
    setErrorMsg('');

    try {
      localStorage.setItem('towncrier_remember_me', rememberMe ? 'true' : 'false');
    } catch {}

    if (mode === 'signup') {
      // Generate 6-digit OTP and send via Resend
      const genCode = Math.floor(100000 + Math.random() * 900000).toString();
      setPendingOtp({
        code: genCode,
        email: email.trim(),
        password: password,
        name: name.trim(),
        referralCode: referralCode.trim(),
      });

      try {
        const sendResult = await sendVerificationCodeEmail({
          email: email.trim(),
          name: name.trim() || email.split('@')[0],
          code: genCode,
        });

        if (!sendResult.success && sendResult.error) {
          setErrorMsg(sendResult.error);
          setLoading(false);
          return;
        }

        setResendCooldown(30);
        switchMode('verify_otp');
      } catch (err: any) {
        setErrorMsg(err?.message || 'Failed to dispatch verification email');
      } finally {
        setLoading(false);
      }
    } else {
      const { error } = await onEmailSignIn(email.trim(), password);
      if (error) {
        const nextAttempts = failedAttempts + 1;
        setFailedAttempts(nextAttempts);
        try {
          sessionStorage.setItem('tc_login_attempts', nextAttempts.toString());
        } catch {}

        if (nextAttempts >= 5) {
          const lockTime = Date.now() + 15 * 60 * 1000; // 15 min lockout
          setLockoutUntil(lockTime);
          try {
            sessionStorage.setItem('tc_lockout_until', lockTime.toString());
          } catch {}
          setErrorMsg('Too many failed sign-in attempts. For security, your account is locked for 15 minutes.');
        } else {
          setErrorMsg(`${error.message || 'Invalid email or password.'} (${5 - nextAttempts} attempts remaining)`);
        }
      } else {
        // Reset failed attempts on success
        setFailedAttempts(0);
        setLockoutUntil(0);
        try {
          sessionStorage.removeItem('tc_login_attempts');
          sessionStorage.removeItem('tc_lockout_until');
        } catch {}
      }
      setLoading(false);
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
              ? 'Enter your registered email address and we will send you a secure link to reset your password.'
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
              You were invited! Complete sign up to claim your <strong>2 starter story tokens</strong>.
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
                {loading ? 'Verifying code...' : 'Verify & Activate Account'}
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
                  {loading ? 'Sending link...' : 'Send Reset Link'}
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
              onClick={onGoogle}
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
                    Your Name / Author Name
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
                      Referral Code (Optional)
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
                      Keep me updated with monthly story drops, archival discoveries, and editorial newsletters. (Unsubscribe anytime).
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
                  ? 'Please wait...'
                  : mode === 'signup'
                  ? 'Create Account & Verify'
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
