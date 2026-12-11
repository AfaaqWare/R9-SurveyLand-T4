"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { TokenService } from "@/services/tokenService";
import { AuthLoadingScreen } from "../atoms/AuthLoadingScreen";
import { AuthGuardProps, GuardStatus } from "../../types/types";

function subscribe(callback: () => void) {
  window.addEventListener("focus", callback);
  document.addEventListener("visibilitychange", callback);
  return () => {
    window.removeEventListener("focus", callback);
    document.removeEventListener("visibilitychange", callback);
  };
}

const getServerSnapshot = (): GuardStatus => "checking";

export function AuthGuard({
  children,
  mode,
  loginPath = "/login",
  homePath = "/",
}: AuthGuardProps) {
  const router = useRouter();

  const getSnapshot = useCallback((): GuardStatus => {
    const isAuthenticated = TokenService.hasToken();
    if (mode === "protected" && !isAuthenticated) return "redirecting";
    if (mode === "guest" && isAuthenticated) return "redirecting";
    return "authorized";
  }, [mode]);

  const status = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    if (status === "redirecting") {
      router.replace(mode === "protected" ? loginPath : homePath);
    }
  }, [status, mode, loginPath, homePath, router]);

  if (status !== "authorized") {
    return <AuthLoadingScreen />;
  }

  return <>{children}</>;
}
