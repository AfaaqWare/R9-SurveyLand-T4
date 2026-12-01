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
}

export default function EmptyState({ message, className }: Props) {
  const t = useTranslations("ui-state");

  return (
    <div className={`flex min-h-[60vh] flex-col items-center justify-center ${className || ""}`}>
      <Player autoplay loop src="/assets/lottie/No-Data.json" className="h-48 w-48" />
      <p className="mt-4 text-muted-foreground">{message ?? t("empty.default")}</p>
    </div>
  );
}
