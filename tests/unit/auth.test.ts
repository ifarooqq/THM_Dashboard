import { describe, it, expect, beforeEach } from 'vitest';
import { useAuthStore } from '../../src/features/auth/store';

describe('Auth Store', () => {
  beforeEach(() => {
    useAuthStore.getState().logout();
    localStorage.clear();
  });

  it('updates state on login and sets localStorage', () => {
    const user = { uuid: '1', email: 'test@test.com', first_name: 'Test', last_name: 'User' };
    const org = { uuid: 'org-1', name: 'Test Org' };
    
    useAuthStore.getState().login(user, org, ['admin']);
    
    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(true);
    expect(state.user).toEqual(user);
    expect(state.activeOrganization).toEqual(org);
    expect(localStorage.getItem('activeOrganization')).toBe('org-1');
  });

  it('clears state on logout', () => {
    useAuthStore.getState().logout();
    
    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(false);
    expect(state.user).toBeNull();
    expect(localStorage.getItem('activeOrganization')).toBeNull();
  });
});
