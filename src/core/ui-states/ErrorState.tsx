"use client";

import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";

const Player = dynamic(
  () => import("@lottiefiles/react-lottie-player").then((mod) => mod.Player),
  { ssr: false },
);

interface Props {
  message?: string;
  className?: string;
  onRetry?: () => void;
  retryLabel?: string;
}

export default function ErrorState({ message, className, onRetry, retryLabel }: Props) {
  const t = useTranslations("ui-state.error");

  return (
    <div className={`flex min-h-[60vh] flex-col items-center justify-center ${className || ""}`}>
      <Player autoplay loop src="/assets/lottie/error.json" className="h-48 w-48" />
      <p className="mt-4 text-destructive">{message ?? t("default")}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 cursor-pointer rounded-lg bg-destructive px-6 py-2 text-primary-foreground transition hover:opacity-90"
        >
          {retryLabel ?? t("retry")}
        </button>
      )}
    </div>
  );
}
