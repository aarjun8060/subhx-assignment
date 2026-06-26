"use client";

import { useEffect, useRef } from "react";
import { jwtDecode } from "jwt-decode";
import { useAuthStore } from "@/store/auth-store";
import {
  refreshAccessToken,
  handleSessionExpired,
  resetSessionExpiredFlag,
} from "@/lib/auth-session";

const REFRESH_BUFFER_MS = 60 * 1000;

interface JwtPayload {
  exp?: number;
}

export function useTokenRefresh() {
  const accessToken = useAuthStore((state) => state.accessToken);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (!accessToken || !isAuthenticated) {
      return;
    }

    resetSessionExpiredFlag();

    let expiresAt: number;
    try {
      const decoded = jwtDecode<JwtPayload>(accessToken);
      if (!decoded.exp) return;
      expiresAt = decoded.exp * 1000;
    } catch {
      return;
    }

    const refreshAt = expiresAt - REFRESH_BUFFER_MS;
    const delay = refreshAt - Date.now();

    const scheduleRefresh = (ms: number) => {
      timerRef.current = setTimeout(async () => {
        const newToken = await refreshAccessToken();
        if (!newToken) {
          handleSessionExpired();
        }
      }, ms);
    };

    if (delay <= 0) {
      scheduleRefresh(0);
    } else {
      scheduleRefresh(delay);
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [accessToken, isAuthenticated]);
}
