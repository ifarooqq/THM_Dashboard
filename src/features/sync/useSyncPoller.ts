import { useEffect, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '../../api/client';
import { useAuthStore } from '../auth/store';

export function useSyncPoller(intervalMs = 60000) {
  const queryClient = useQueryClient();
  const { isAuthenticated } = useAuthStore();
  const cursorRef = useRef<number>(0);
  const deviceUuid = localStorage.getItem('device_uuid');

  useEffect(() => {
    if (!isAuthenticated || !deviceUuid) return;

    let timeoutId: ReturnType<typeof setTimeout>;

    const poll = async () => {
      try {
        const response = await apiFetch<{ changes: boolean, new_cursor: number }>(`/sync/changes?since_id=${cursorRef.current}`);
        
        if (response.ok && response.data?.changes) {
          // Instead of manually mutating cache (which is error-prone with deltas),
          // we invalidate relevant queries to fetch fresh data.
          queryClient.invalidateQueries({ queryKey: ['projects'] });
          
          cursorRef.current = response.data.new_cursor;
          
          // Update cursor on backend
          await apiFetch(`/devices/${deviceUuid}/cursor`, {
            method: 'PATCH',
            body: JSON.stringify({ cursor: cursorRef.current })
          });
        }
      } catch (err) {
        console.error('Sync poller error:', err);
      } finally {
        timeoutId = setTimeout(poll, intervalMs);
      }
    };

    // Initial delay before starting poll
    timeoutId = setTimeout(poll, intervalMs);

    return () => clearTimeout(timeoutId);
  }, [isAuthenticated, deviceUuid, intervalMs, queryClient]);
}
