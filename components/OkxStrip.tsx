import { SEASON } from "@/lib/constants";

export function OkxStrip() {
  return (
    <section className="border-b border-line-2">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10 py-4 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-[12px]">
          <span className="text-text-4">$</span>
          <span className="text-syn-keyword">season</span>
          <span className="text-text-3">--id</span>{" "}
          <span className="text-syn-string">&quot;{SEASON.label}&quot;</span>
          <span className="text-text-3">--partner</span>{" "}
          <span className="text-syn-string">&quot;{SEASON.partner}&quot;</span>
          <span className="text-text-3">--pool</span>{" "}
          <span className="text-syn-num">{SEASON.poolShort}</span>
          <span className="text-text-3">--ends</span>{" "}
          <span className="text-syn-string">&quot;{SEASON.endsAt}&quot;</span>
        </div>
        <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-3 flex items-center gap-2 sm:justify-end">
          <span className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse" />
          live snapshot · refreshed 1h ago
        </div>
      </div>
    </section>
  );
}
