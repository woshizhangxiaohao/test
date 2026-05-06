"use client";

import * as React from "react";

type Variant = "brand" | "outline" | "ghost";
type Size = "md" | "sm";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  prompt?: string;
};

const base =
  "inline-flex items-center gap-2 font-mono uppercase tracking-[0.08em] " +
  "transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed " +
  "border whitespace-nowrap select-none";

const sizeMap: Record<Size, string> = {
  md: "h-10 px-4 text-[12px]",
  sm: "h-8 px-3 text-[11px]",
};

const variantMap: Record<Variant, string> = {
  brand:
    "bg-brand text-[#0a0a0a] border-brand hover:bg-[color:var(--brand-2)] hover:border-[color:var(--brand-2)] hover:text-white",
  outline:
    "bg-transparent text-text border-line-2 hover:border-text hover:text-text",
  ghost:
    "bg-transparent text-text-2 border-transparent hover:text-text",
};

export function Button({
  variant = "brand",
  size = "md",
  prompt,
  className,
  children,
  ...rest
}: Props) {
  return (
    <button
      {...rest}
      className={`${base} ${sizeMap[size]} ${variantMap[variant]} ${className ?? ""}`}
    >
      {prompt && (
        <span className="opacity-50 normal-case tracking-normal">{prompt}</span>
      )}
      {children}
    </button>
  );
}
