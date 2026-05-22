export interface ApiResponse<T> {
  ok: boolean;
  request_id: string;
  data: T | null;
  meta: Record<string, any> | null;
  error: { code: string; message: string } | null;
}

let csrfToken: string | null = null;
let csrfPromise: Promise<void> | null = null;

const API_BASE = '/api/v1';

export async function fetchCsrfToken(): Promise<void> {
  if (csrfPromise) return csrfPromise;
  
  csrfPromise = (async () => {
    try {
      const res = await fetch(`${API_BASE}/auth/csrf`, {
        method: 'GET',
        headers: { 'Accept': 'application/json' },
      });
      if (res.ok) {
        const data = await res.json();
        csrfToken = data.data?.token || null;
      }
    } catch (e) {
      console.error('Failed to fetch CSRF token', e);
    } finally {
      csrfPromise = null;
    }
  })();
  
  return csrfPromise;
}

export function clearCsrfToken() {
  csrfToken = null;
}

export async function apiFetch<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE}${endpoint}`;
  
  const headers = new Headers(options.headers || {});
  headers.set('Accept', 'application/json');
  
  // Need CSRF for mutations
  const isMutation = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(options.method?.toUpperCase() || 'GET');
  
  if (isMutation) {
    headers.set('Content-Type', 'application/json');
    if (!csrfToken) {
      await fetchCsrfToken();
    }
    if (csrfToken) {
      headers.set('X-CSRF-Token', csrfToken);
    }
  }

  // Get Org ID from localStorage or wherever it's stored
  const activeOrg = localStorage.getItem('activeOrganization');
  if (activeOrg) {
    headers.set('X-Organization-UUID', activeOrg);
  }

  options.headers = headers;
  options.credentials = 'include'; // Ensure cookies are sent

  let response = await fetch(url, options);

  // Handle CSRF Expiration (419 or 403 based on backend)
  if (isMutation && (response.status === 419 || response.status === 403)) {
    // Attempt to refresh CSRF and replay
    await fetchCsrfToken();
    if (csrfToken) {
      headers.set('X-CSRF-Token', csrfToken);
      options.headers = headers;
      response = await fetch(url, options);
    }
  }

  // Handle Unauthorized globally
  if (response.status === 401) {
    // Dispatch logout event or handle redirect
    window.dispatchEvent(new CustomEvent('auth:unauthorized'));
  }

  let result: ApiResponse<T>;
  try {
    result = await response.json();
  } catch (e) {
    result = {
      ok: false,
      request_id: '',
      data: null,
      meta: null,
      error: { code: 'parse_error', message: 'Failed to parse response' }
    };
  }

  if (!response.ok) {
    result.ok = false;
    if (!result.error) {
      result.error = { code: 'http_error', message: `HTTP Error ${response.status}` };
    }
  }

  return result;
}
