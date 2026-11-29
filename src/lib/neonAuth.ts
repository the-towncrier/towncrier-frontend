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

let cachedToken: { value: string; expiresAt: number } | null = null;

async function authRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!AUTH_URL) throw new AuthError(0, 'VITE_NEON_AUTH_URL is not configured');
  const res = await fetch(`${AUTH_URL}${path}`, {
    ...init,
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...(init.headers || {}) },
  });
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new AuthError(res.status, body?.message || `Auth request failed (${res.status})`, body?.code);
  return body as T;
}

export async function getSessionUser(): Promise<AuthUser | null> {
  const session = await authRequest<{ user?: AuthUser } | null>('/get-session');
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
