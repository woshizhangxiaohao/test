import { SEASON } from "@/lib/constants";
import { PixelArrow } from "./ui/PixelArrow";

const SEASON_LABEL = `Season ${SEASON.index} ends ${SEASON.endsAt}`;

export function Footer() {
  return (
    <footer
      id="apply"
      className="border-t border-line-2 mt-auto bg-[color:var(--bg)]"
    >
      <div className="mx-auto max-w-[1280px] min-h-[68px] px-5 md:px-10 py-4 md:py-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <a
            href="#path"
            className="group inline-flex items-center justify-center gap-2 bg-brand text-text px-4 h-10 font-sans text-[14px] uppercase tracking-[0.02em] hover:bg-[color:var(--brand-2)] hover:text-white transition-colors"
          >
            Open OKX Agentic Wallet
            <PixelArrow />
          </a>
          <a
            href="#leaderboard"
            className="group inline-flex items-center justify-center gap-2 bg-transparent text-text border border-line-2 px-4 h-10 font-sans text-[14px] uppercase tracking-[0.02em] hover:border-text transition-colors"
          >
            View Agent Arena
            <PixelArrow />
          </a>
        </div>

        <span className="font-sans text-[12px] md:text-[14px] text-text-3 text-left sm:text-right">
          Powered by <span className="text-text-2">Agent Arena</span> ·{" "}
          {SEASON_LABEL}
        </span>
      </div>
    </footer>
  );
}
