"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";

interface Props {
  title?: string;
  description?: string;
  backHomeLabel?: string;
  className?: string;
}

export default function NotFoundState({ title, description, backHomeLabel, className }: Props) {
  const t = useTranslations("ui-state.notFound");

  return (
    <div
      className={`flex min-h-screen flex-col items-center justify-center px-4 text-center ${className || ""}`}
    >
      <h1 className="mb-4 text-4xl font-bold">{title ?? t("title")}</h1>
      <p className="mb-6 text-muted-foreground">{description ?? t("description")}</p>
      <Link
        href="/"
        className="rounded-lg bg-primary px-6 py-3 text-primary-foreground transition hover:opacity-90"
      >
        {backHomeLabel ?? t("backHome")}
      </Link>
    </div>
  );
}
