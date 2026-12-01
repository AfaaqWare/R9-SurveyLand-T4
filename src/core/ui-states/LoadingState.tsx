"use client";

import { useTranslations } from "next-intl";

interface Props {
  message?: string;
  className?: string;
}

export default function LoadingState({ message, className }: Props) {
  const t = useTranslations("ui-state.loading");

  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex min-h-[60vh] flex-col items-center justify-center ${className || ""}`}
    >
      <span
        aria-hidden="true"
        className="h-10 w-10 animate-spin rounded-full border-4 border-muted border-t-primary"
      />
      <p className="mt-4 text-muted-foreground">{message ?? t("default")}</p>
    </div>
  );
}
