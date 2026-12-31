const AUTH_URL = String((import.meta as any).env?.VITE_NEON_AUTH_URL || '').replace(/\/+$/, '');
const TOKEN_REFRESH_MARGIN_MS = 60_000;

export interface AuthUser {
  id: string;
  email: string;
  name?: string | null;
  image?: string | null;
  createdAt?: string;
}

export class AuthError extends Error {
  constructor(public status: number, message: string, public code?: string) {
    super(message);
  }
}

const AUTH_MESSAGES: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: "That email and password don't match. Please try again.",
  INVALID_PASSWORD: "That password isn't right. Please try again.",
  USER_NOT_FOUND: "We couldn't find an account with that email.",
  INVALID_EMAIL: "That email address doesn't look right.",
  USER_ALREADY_EXISTS: 'An account with this email already exists. Try signing in instead.',
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: 'An account with this email already exists. Try signing in instead.',
  PASSWORD_TOO_SHORT: 'Your password needs to be at least 8 characters.',
  PASSWORD_TOO_LONG: 'That password is too long. Please choose a shorter one.',
  EMAIL_NOT_VERIFIED: 'Please confirm your email address first.',
  INVALID_OTP: "That code isn't right. Check the email we sent and try again.",
  OTP_EXPIRED: 'That code has expired. Ask for a new one below.',
  TOO_MANY_ATTEMPTS: 'Too many tries. Ask for a new code and try again.',
  SESSION_EXPIRED: 'You were signed out. Please sign in again.',
  INVALID_TOKEN: 'This reset link has expired or was already used. Ask for a new one from the sign-in box.',
};

function friendlyAuthMessage(status: number, code?: string): string {
  if (code && AUTH_MESSAGES[code]) return AUTH_MESSAGES[code];
  if (status === 429) return 'Too many attempts. Please wait a few minutes and try again.';
  if (status === 0) return "We couldn't connect. Check your internet connection and try again.";
  return "We couldn't sign you in just now. Please try again in a moment.";
}

let cachedToken: { value: string; expiresAt: number } | null = null;

async function authRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!AUTH_URL) {
    console.error('VITE_NEON_AUTH_URL is not configured');
    throw new AuthError(-1, 'Sign-in is unavailable right now. Please try again later.');
  }
  let res: Response;
  try {
    res = await fetch(`${AUTH_URL}${path}`, {
      ...init,
      credentials: 'include',
      headers: { 'Content-Type': 'application/json', ...(init.headers || {}) },
    });
  } catch {
    throw new AuthError(0, friendlyAuthMessage(0));
  }
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new AuthError(res.status, friendlyAuthMessage(res.status, body?.code), body?.code);
  return body as T;
}

export async function getSessionUser(): Promise<AuthUser | null> {
  // Google sign-in returns with a one-time code; Neon Auth only creates the session when get-session receives it.
  const url = new URL(window.location.href);
  const verifier = url.searchParams.get('neon_auth_session_verifier');
  const query = verifier ? `?neon_auth_session_verifier=${encodeURIComponent(verifier)}` : '';
  const request = (path: string) => authRequest<{ user?: AuthUser } | null>(path);
  // A used or stale code is rejected; that must not hide an existing session.
  const session = await request(`/get-session${query}`).catch((e) => {
    if (!verifier) throw e;
    return request('/get-session');
  });
  if (verifier) {
    url.searchParams.delete('neon_auth_session_verifier');
    window.history.replaceState(window.history.state, '', url);
  }
  return session?.user ?? null;
}

export async function signInWithPassword(email: string, password: string): Promise<AuthUser> {
  cachedToken = null;
  const { user } = await authRequest<{ user: AuthUser }>('/sign-in/email', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  return user;
}

export async function signUpWithPassword(email: string, password: string, name: string, image?: string): Promise<AuthUser> {
  cachedToken = null;
  const { user } = await authRequest<{ user: AuthUser }>('/sign-up/email', {
    method: 'POST',
    body: JSON.stringify({ email, password, name, image }),
  });
  return user;
}

/** Confirms the emailed code; Neon Auth then signs the user in. */
export async function verifyEmailOtp(email: string, otp: string): Promise<AuthUser> {
  cachedToken = null;
  const { user } = await authRequest<{ user: AuthUser }>('/email-otp/verify-email', {
    method: 'POST',
    body: JSON.stringify({ email, otp }),
  });
  return user;
}

export async function sendVerificationOtp(email: string): Promise<void> {
  await authRequest('/email-otp/send-verification-otp', {
    method: 'POST',
    body: JSON.stringify({ email, type: 'email-verification' }),
  });
}

export async function signInWithGoogle(callbackURL: string): Promise<void> {
  const { url } = await authRequest<{ url: string }>('/sign-in/social', {
    method: 'POST',
    body: JSON.stringify({ provider: 'google', callbackURL }),
  });
  window.location.assign(url);
}

export async function requestPasswordReset(email: string, redirectTo: string): Promise<void> {
  await authRequest('/request-password-reset', { method: 'POST', body: JSON.stringify({ email, redirectTo }) });
}

/** Sets a new password from the token in the emailed reset link. It does not sign anyone in. */
export async function resetPassword(token: string, newPassword: string): Promise<void> {
  await authRequest('/reset-password', { method: 'POST', body: JSON.stringify({ token, newPassword }) });
}

export async function signOut(): Promise<void> {
  cachedToken = null;
  await authRequest('/sign-out', { method: 'POST', body: '{}' });
}

/** Short-lived JWT for the Django API; null when nobody is signed in. */
export async function getAccessToken(): Promise<string | null> {
  if (cachedToken && cachedToken.expiresAt - TOKEN_REFRESH_MARGIN_MS > Date.now()) return cachedToken.value;
  try {
    const { token } = await authRequest<{ token: string }>('/token');
    const { exp } = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    cachedToken = { value: token, expiresAt: exp * 1000 };
    return token;
  } catch {
    cachedToken = null;
    return null;
  }
}
