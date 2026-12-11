import { ReactNode } from "react";

export type AuthMode = "login" | "register";

export type AuthGuardMode = "protected" | "guest";

export type GuardStatus = "checking" | "authorized" | "redirecting";

export interface AuthLoadingScreenProps {
  label?: string;
}

export interface AuthLayoutProps {
  children: ReactNode;
}

export interface AuthGuardProps {
  children: ReactNode;
  mode: AuthGuardMode;
  loginPath?: string;
  homePath?: string;
}
