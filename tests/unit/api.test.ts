import { describe, it, expect, vi, beforeEach } from 'vitest';
import { apiFetch, clearCsrfToken } from '../../src/api/client';

describe('apiFetch', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
    clearCsrfToken();
    localStorage.clear();
  });

  it('adds Organization UUID from localStorage', async () => {
    localStorage.setItem('activeOrganization', 'org-123');
    
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ ok: true, data: { success: true } })
    } as Response);

    await apiFetch('/test');

    expect(fetch).toHaveBeenCalledWith(
      '/api/v1/test',
      expect.objectContaining({
        headers: expect.any(Headers)
      })
    );
    
    const callArgs = vi.mocked(fetch).mock.calls[0];
    const headers = callArgs[1]?.headers as Headers;
    expect(headers.get('X-Organization-UUID')).toBe('org-123');
  });

  it('fetches and attaches CSRF on mutations', async () => {
    vi.mocked(fetch)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ data: { token: 'csrf-123' } }) // CSRF response
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ ok: true }) // Actual request response
      } as Response);

    await apiFetch('/test', { method: 'POST' });

    expect(fetch).toHaveBeenCalledTimes(2);
    
    const actualCall = vi.mocked(fetch).mock.calls[1];
    const headers = actualCall[1]?.headers as Headers;
    expect(headers.get('X-CSRF-Token')).toBe('csrf-123');
  });
});
