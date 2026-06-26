"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "@/components/ui/logo";
import { useAuthStore } from "@/store/auth-store";
import { useTokenRefresh } from "@/hooks/use-token-refresh";

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, isLoading, initAuth, logout } = useAuthStore();

  useTokenRefresh();

  useEffect(() => {
    initAuth();
  }, [initAuth]);

  const handleLogout = async () => {
    await logout();
    router.push("/auth");
  };

  return (
    <div className="bg-background min-h-svh">
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
          <Logo />
          <div className="flex items-center gap-4">
            {!isLoading && user && (
              <span className="text-muted-foreground text-sm">
                {user.name} ({user.role || "Employee"})
              </span>
            )}
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl p-6">{children}</main>
    </div>
  );
}
