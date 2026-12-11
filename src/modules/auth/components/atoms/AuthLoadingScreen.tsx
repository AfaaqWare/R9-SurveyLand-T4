"use client";

import { useTranslations } from "next-intl";
import { AuthLoadingScreenProps } from "../../types/types";

export function AuthLoadingScreen({ label }: AuthLoadingScreenProps) {
  const t = useTranslations("auth.guard");

  return (
    <div
      role="status"
      aria-live="polite"
      className="ds-bg-primary-300 flex min-h-screen w-full flex-col items-center justify-center px-4"
    >
      <div className="ds-bg-card ds-border-muted ds-shadow-sm flex flex-col items-center gap-4 rounded-2xl border px-8 py-7">
        <span
          aria-hidden="true"
          className="ds-border-muted border-t-secondary size-10 animate-spin rounded-full border-4"
        />
        <p className="ds-text-secondary-brand font-sans text-sm font-bold">
          {label ?? t("checking")}
        </p>
      </div>
    </div>
  );
}
