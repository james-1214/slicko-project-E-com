/**
 * Reusable API client. Base URL comes from EXPO_PUBLIC_API_BASE_URL — nothing
 * production-specific is hardcoded. When it is not set, calls fail fast with
 * `NOT_CONFIGURED` so screens can show an honest state (not fake data).
 */
export type ApiErrorCode = 'NOT_CONFIGURED' | 'NETWORK' | 'TIMEOUT' | 'HTTP' | 'PARSE';

export class ApiError extends Error {
  constructor(
    public code: ApiErrorCode,
    message: string,
    public status?: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

const BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL?.replace(/\/$/, '');
export const isApiConfigured = () => !!BASE_URL;

type Query = Record<string, string | number | boolean | null | undefined>;
type Options = { params?: Query; signal?: AbortSignal; timeoutMs?: number; method?: 'GET' | 'POST' | 'DELETE'; body?: unknown };

export async function apiRequest<T>(path: string, { params, signal, timeoutMs = 12000, method = 'GET', body }: Options = {}): Promise<T> {
  if (!BASE_URL) throw new ApiError('NOT_CONFIGURED', 'EXPO_PUBLIC_API_BASE_URL is not set');

  const qs = params
    ? '?' +
      Object.entries(params)
        .filter(([, v]) => v !== undefined && v !== null && v !== '')
        .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
        .join('&')
    : '';

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort('timeout'), timeoutMs);
  signal?.addEventListener('abort', () => ctrl.abort(signal.reason));

  try {
    const res = await fetch(`${BASE_URL}${path}${qs}`, {
      method,
      signal: ctrl.signal,
      headers: { Accept: 'application/json', ...(body ? { 'Content-Type': 'application/json' } : null) },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) throw new ApiError('HTTP', `Request failed (${res.status})`, res.status);
    try {
      return (await res.json()) as T;
    } catch {
      throw new ApiError('PARSE', 'Invalid response from server');
    }
  } catch (e) {
    if (e instanceof ApiError) throw e;
    if (ctrl.signal.aborted && ctrl.signal.reason === 'timeout') throw new ApiError('TIMEOUT', 'The request timed out');
    if (signal?.aborted) throw e; // caller cancelled — let it propagate untouched
    throw new ApiError('NETWORK', 'Network error');
  } finally {
    clearTimeout(timer);
  }
}
