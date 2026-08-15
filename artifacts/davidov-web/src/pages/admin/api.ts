// Thin fetch client for the Admin API (session cookie auth).
const BASE = `${import.meta.env.BASE_URL}api/admin`;

export class ApiError extends Error {
  status: number;
  details?: unknown;
  constructor(status: number, message: string, details?: unknown) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    credentials: 'include',
    headers: init?.body instanceof FormData ? undefined : { 'Content-Type': 'application/json' },
    ...init,
  });
  const body = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ApiError(res.status, (body as { error?: string })?.error ?? 'request_failed', (body as { details?: unknown })?.details);
  }
  return body as T;
}

export const adminApi = {
  login: (password: string) => request<{ ok: boolean }>('/login', { method: 'POST', body: JSON.stringify({ password }) }),
  logout: () => request<{ ok: boolean }>('/logout', { method: 'POST' }),
  me: () => request<{ authenticated: boolean }>('/me'),
  list: <T = Record<string, unknown>>(collection: string) => request<T[]>(`/collections/${collection}`),
  create: (collection: string, data: unknown) =>
    request<Record<string, unknown>>(`/collections/${collection}`, { method: 'POST', body: JSON.stringify(data) }),
  update: (collection: string, id: number, data: unknown) =>
    request<Record<string, unknown>>(`/collections/${collection}/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove: (collection: string, id: number) =>
    request<{ ok: boolean }>(`/collections/${collection}/${id}`, { method: 'DELETE' }),
  reorder: (collection: string, ids: number[]) =>
    request<{ ok: boolean }>(`/collections/${collection}/reorder`, { method: 'POST', body: JSON.stringify({ ids }) }),
  getSingleton: <T = Record<string, unknown>>(name: string) => request<T>(`/singletons/${name}`),
  putSingleton: (name: string, data: unknown) =>
    request<Record<string, unknown>>(`/singletons/${name}`, { method: 'PUT', body: JSON.stringify(data) }),
  leads: () => request<Record<string, unknown>[]>('/leads'),
  leadStatus: (id: number, status: string) =>
    request<Record<string, unknown>>(`/leads/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  upload: async (file: File): Promise<{ url: string; contentType: string; previewUrl?: string | null }> => {
    const fd = new FormData();
    fd.append('file', file);
    return request<{ url: string; contentType: string; previewUrl?: string | null }>('/upload', { method: 'POST', body: fd });
  },
};
