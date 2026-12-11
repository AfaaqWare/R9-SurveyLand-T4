import type { ReactNode } from "react";
import { AuthHeader } from "../molecules/AuthHeader";

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="ds-bg-primary-300 ds-text-primary min-h-screen flex-1 px-4 py-6 sm:px-6 sm:py-10 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <AuthHeader />
        <main className="mx-auto max-w-lg pb-10">{children}</main>
      </div>
    </div>
  );
}
