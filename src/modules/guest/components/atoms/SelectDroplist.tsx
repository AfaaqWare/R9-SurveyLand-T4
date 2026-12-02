"use client";

import React from "react";
import { ChevronDown } from "lucide-react";

export default function SelectDroplist({
  icon,
  text,
  options,
  type,
  currentValue,
  callback,
}: {
  icon: React.ReactNode;
  type: "property" | "budget";
  text: string;
  options: string[];
  currentValue: string;
  callback: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}) {
  const selectId = `hero-${type}-type`;

  return (
    <div
      className={`md:col-span-${type === "property" ? 3 : 2} relative flex items-center`}
    >
      <label htmlFor={selectId} className="sr-only">
        {text}
      </label>
      {icon}
      <select
        id={selectId}
        name={type === "property" ? "propertyType" : "budget"}
        suppressHydrationWarning
        value={currentValue}
        onChange={callback}
        className="w-full h-13 pe-11 ps-9 appearance-none bg-(--gold-light)/80 hover:bg-(--gold-light-hover) focus:bg-(--color-bg-card) text-(--color-text-secondary) focus:text-(--color-text-primary) text-sm font-medium rounded-xl border ds-border-alt focus:ds-border-focus focus:outline-none focus:ring-2 focus:ring-(--gold-normal)/25 ds-transition-fast cursor-pointer"
      >
        <option value="">{text}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown
        className="w-4 h-4 text-(--color-text-secondary) absolute inset-s-3.5 pointer-events-none"
        strokeWidth={2}
        aria-hidden="true"
      />
    </div>
  );
}
