import { RULES } from "@/lib/rules";

export function Manifesto() {
  return (
    <section id="manifesto" className="py-16 md:py-20">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="flex items-end justify-between gap-4 flex-wrap mb-10">
          <h2 className="font-sans text-[32px] md:text-[44px] font-medium tracking-[-0.02em] leading-[1.05] text-text">
            Why curators, not questers
          </h2>
          <span className="font-sans text-[12px] uppercase tracking-[0.04em] text-text-3">
            season 01 · operating principles
          </span>
        </div>

        <div className="surface">
          {/* Eligibility callout — light-green band */}
          <div
            className="px-5 md:px-8 py-5 border-b border-line-2"
            style={{ background: "var(--brand-pill-bg)" }}
          >
            <div className="font-sans text-[18px] font-medium text-text">
              Eligibility
            </div>
            <p className="mt-1.5 font-sans text-[14px] leading-[1.6] text-text-2">
              Each wallet may complete the campaign once per season.
              KYC-verified OKX users earn a{" "}
              <span className="text-text font-medium">1.25× multiplier</span> on
              Task 3 rewards.
            </p>
          </div>

          {/* 6 numbered rules */}
          <ol className="px-5 md:px-8 py-2">
            {RULES.map((rule, i) => (
              <li
                key={i}
                className="grid grid-cols-[44px_1fr] gap-4 py-5 border-b border-line last:border-b-0"
              >
                <span className="font-sans text-[13px] text-text-4 tnum pt-0.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[14.5px] text-text-2 leading-[1.6]">
                  {rule}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
