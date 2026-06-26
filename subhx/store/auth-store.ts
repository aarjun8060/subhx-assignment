import { create } from "zustand";
import { authApi } from "@/lib/api";
import { refreshAccessToken } from "@/lib/auth-session";
import type { User } from "@/types";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  setAccessToken: (token: string | null) => void;
  clearSession: () => void;
  logout: () => Promise<void>;
  initAuth: () => Promise<void>;
}

let initPromise: Promise<void> | null = null;

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  accessToken: null,
  isLoading: true,
  isAuthenticated: false,

  setUser: (user) => set({ user, isAuthenticated: !!user }),

  setAccessToken: (token) => set({ accessToken: token }),

  clearSession: () => {
    initPromise = null;
    set({
      user: null,
      accessToken: null,
      isAuthenticated: false,
      isLoading: false,
    });
  },

  logout: async () => {
    try {
      await authApi.logout();
    } catch {
      // clear local state even if API fails
    } finally {
      get().clearSession();
    }
  },

  initAuth: async () => {
    const { user, accessToken } = get();
    if (user && accessToken) {
      set({ isLoading: false, isAuthenticated: true });
      return;
    }

    if (initPromise) {
      return initPromise;
    }

    initPromise = (async () => {
      set({ isLoading: true });
      try {
        let token = get().accessToken;

        if (!token) {
          token = await refreshAccessToken();
        }

        if (token) {
          get().setAccessToken(token);
          const fetchedUser = await authApi.me();
          set({ user: fetchedUser, isAuthenticated: true });
        } else {
          set({ user: null, isAuthenticated: false, accessToken: null });
        }
      } catch {
        get().clearSession();
      } finally {
        set({ isLoading: false });
      }
    })();

    try {
      await initPromise;
    } finally {
      initPromise = null;
    }
  },
}));

export const getAccessToken = () => useAuthStore.getState().accessToken;
