import { AuthError, getAccessToken } from './neonAuth';

const API_BASE_URL = String((import.meta as any).env?.VITE_API_BASE_URL || '').replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(public status: number, public code: string, message: string) {
    super(message);
  }
}

export const OFFLINE_MESSAGE = "We couldn't connect. Check your internet connection and try again.";

// Server messages that are already written for people; everything else gets a plain message by status.
const READABLE_CODES = new Set(['admin_exists', 'story_forbidden', 'invalid_unsubscribe_link', 'invalid_cancel_link', 'invite_not_found', 'invite_expired', 'invite_used', 'account_exists']);

function waitText(retryAfter: string | null): string {
  const seconds = Number(retryAfter);
  if (!seconds) return 'in a little while';
  if (seconds < 90) return 'in a minute';
  const minutes = Math.ceil(seconds / 60);
  return minutes < 90 ? `in about ${minutes} minutes` : `in about ${Math.ceil(minutes / 60)} hours`;
}

/** Turns an API failure into something a reader can act on. */
export function friendlyMessage(status: number, code: string, serverMessage: string, retryAfter: string | null = null): string {
  if (READABLE_CODES.has(code) && serverMessage) return serverMessage;
  if (status === 401) return 'Please sign in to continue.';
  if (status === 403) return "You don't have permission to do that.";
  if (status === 404) return "We couldn't find what you were looking for. It may have been moved or deleted.";
  if (status === 409) return 'That already exists.';
  if (status === 429) {
    // Retry-After isn't exposed cross-origin, so fall back to DRF's "Expected available in N seconds."
    const wait = retryAfter ?? serverMessage.match(/(\d+) seconds?/)?.[1] ?? null;
    return `You've done that a lot in a short time. Please try again ${waitText(wait)}.`;
  }
  if (status === 400) return "Some of the details don't look right. Please check them and try again.";
  return 'Something went wrong on our end. Please try again in a moment.';
}

/**
 * Text that is safe to show a reader for any caught error. API and sign-in errors already carry
 * plain messages; anything else (a code bug, a parse error) gets the fallback instead of its raw text.
 */
export function userMessage(e: unknown, fallback: string): string {
  return (e instanceof ApiError || e instanceof AuthError) && e.message ? e.message : fallback;
}

/** Absolute URL for a backend API path, e.g. apiUrl('/api/emails/'). */
export function apiUrl(path: string): string {
  return `${API_BASE_URL}${path}`;
}

/** JSON request to the Django API. Sends the Neon Auth token when signed in; throws ApiError with a reader-friendly message on failure. */
export async function apiRequest<T = any>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body !== undefined) headers.set('Content-Type', 'application/json');
  const token = await getAccessToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);

  let res: Response;
  try {
    res = await fetch(apiUrl(path), { ...init, headers });
  } catch {
    throw new ApiError(0, 'network_error', OFFLINE_MESSAGE);
  }
  if (res.status === 204) return undefined as T;
  const body = await res.json().catch(() => null);
  if (!res.ok) {
    const code = body?.error?.code || 'http_error';
    throw new ApiError(res.status, code, friendlyMessage(res.status, code, body?.error?.message || '', res.headers.get('Retry-After')));
  }
  return body as T;
}
