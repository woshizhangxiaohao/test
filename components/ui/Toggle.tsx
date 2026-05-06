"use client";

import * as React from "react";

type Props = {
  on: boolean;
  onToggle: () => void;
  label?: string;
};

export function Toggle({ on, onToggle, label }: Props) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          onToggle();
        }
      }}
      className={`relative h-6 w-11 rounded-full border transition-colors duration-150 ${
        on
          ? "bg-brand-soft border-brand"
          : "bg-bg-3 border-line-2"
      }`}
    >
      <span
        className={`absolute top-[2px] left-[2px] h-[18px] w-[18px] rounded-full transition-all duration-150 ${
          on ? "translate-x-[20px] bg-brand" : "translate-x-0 bg-text-3"
        }`}
      />
    </button>
  );
}
