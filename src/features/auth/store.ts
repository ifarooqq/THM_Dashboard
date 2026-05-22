import { create } from 'zustand';

export interface User {
  uuid: string;
  email: string;
  first_name: string;
  last_name: string;
}

export interface Organization {
  uuid: string;
  name: string;
}

interface AuthState {
  user: User | null;
  activeOrganization: Organization | null;
  permissions: string[];
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: User, activeOrganization: Organization, permissions: string[]) => void;
  logout: () => void;
  setLoading: (isLoading: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  activeOrganization: null,
  permissions: [],
  isAuthenticated: false,
  isLoading: true,
  
  login: (user, activeOrganization, permissions) => {
    localStorage.setItem('activeOrganization', activeOrganization.uuid);
    set({ user, activeOrganization, permissions, isAuthenticated: true, isLoading: false });
  },
  
  logout: () => {
    localStorage.removeItem('activeOrganization');
    set({ user: null, activeOrganization: null, permissions: [], isAuthenticated: false, isLoading: false });
  },
  
  setLoading: (isLoading) => set({ isLoading }),
}));
