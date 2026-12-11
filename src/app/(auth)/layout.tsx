import { Suspense, type ReactNode } from "react";
import { AuthLayout } from "@/modules/auth/components/organisms/AuthLayout";
import { AuthLoadingScreen } from "@/modules/auth/components/atoms/AuthLoadingScreen";
import { AuthGuard } from "@/modules/auth/components/organisms/AuthGaurd";

export default function AuthRouteLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<AuthLoadingScreen />}>
      <AuthGuard mode="guest" homePath="/">
        <AuthLayout>{children}</AuthLayout>
      </AuthGuard>
    </Suspense>
  );
}
