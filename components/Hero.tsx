"use client";

import { SEASON } from "@/lib/constants";
import { PixelArrow } from "./ui/PixelArrow";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-14 pb-12 sm:pt-20 sm:pb-16 md:pt-24 md:pb-20 lg:pt-0 lg:pb-0 lg:flex-1 lg:flex lg:items-center lg:justify-center"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-10 w-full flex flex-col items-center text-center">
        <div className="pill pill-brand-glass mb-3 h-9 px-4 text-[14px]">
          {`// Quest Campaign · Season ${SEASON.index}`}
        </div>

        <h1 className="font-sans font-medium text-[28px] sm:text-[44px] md:text-[60px] lg:text-[70px] tracking-normal leading-[1.07] text-text max-w-[651px] break-words">
          OKX Agentic Wallet
          <br />
          × Agent Arena
        </h1>

        <p className="mt-5 w-full max-w-[529px] text-[15px] sm:text-[17px] leading-[1.6] text-text-2">
          Initialize your OKX Agentic Wallet to get {SEASON.pool} AIRDROP from
          OKX season pool.
        </p>

        <a
          href="#path"
          className="group mt-6 inline-flex items-center justify-center gap-2 bg-brand text-text px-4 h-10 font-sans text-[14px] uppercase tracking-normal hover:bg-[color:var(--brand-2)] hover:text-white transition-colors"
        >
          Deploy your first agent
          <PixelArrow />
        </a>
      </div>
    </section>
  );
}
