import { getAccessToken } from './neonAuth';

const API_BASE_URL = String((import.meta as any).env?.VITE_API_BASE_URL || '').replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(public status: number, public code: string, message: string) {
    super(message);
  }
}

/** Absolute URL for a backend API path, e.g. apiUrl('/api/emails/'). */
export function apiUrl(path: string): string {
  return `${API_BASE_URL}${path}`;
}

/** JSON request to the Django API. Sends the Neon Auth token when signed in; throws ApiError on non-2xx. */
export async function apiRequest<T = any>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body !== undefined) headers.set('Content-Type', 'application/json');
  const token = await getAccessToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);

  const res = await fetch(apiUrl(path), { ...init, headers });
  if (res.status === 204) return undefined as T;
  const body = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ApiError(res.status, body?.error?.code || 'http_error', body?.error?.message || `Request failed (${res.status})`);
  }
  return body as T;
}
