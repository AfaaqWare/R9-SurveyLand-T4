import type { ReactNode } from "react";
import { AuthLayout } from "@/modules/auth/components/organisms/AuthLayout";

export default function AuthRouteLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <AuthLayout>{children}</AuthLayout>;
}