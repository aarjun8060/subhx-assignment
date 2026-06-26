import { toast } from "sonner";

let refreshPromise: Promise<string | null> | null = null;
let sessionExpiredHandled = false;

export async function refreshAccessToken(): Promise<string | null> {
  if (refreshPromise) {
    return refreshPromise;
  }

  refreshPromise = (async () => {
    const res = await fetch("/api/refresh", {
      method: "POST",
      credentials: "include",
    });
    const data = await res.json();

    if (data.status === "SUCCESS" && data.data?.accessToken) {
      sessionExpiredHandled = false;
      const { useAuthStore } = await import("@/store/auth-store");
      useAuthStore.getState().setAccessToken(data.data.accessToken);
      return data.data.accessToken;
    }

    return null;
  })();

  try {
    return await refreshPromise;
  } finally {
    refreshPromise = null;
  }
}

export function handleSessionExpired() {
  if (sessionExpiredHandled) return;
  sessionExpiredHandled = true;

  const { useAuthStore } =
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- avoid auth-store -> auth-session cycle
    require("@/store/auth-store") as typeof import("@/store/auth-store");
  useAuthStore.getState().clearSession();

  toast.error("Session expired. Please log in again.");

  if (typeof window !== "undefined") {
    window.location.href = "/auth";
  }
}

export function resetSessionExpiredFlag() {
  sessionExpiredHandled = false;
}
