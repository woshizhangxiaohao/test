"use client";

import Image from "next/image";
import Link from "next/link";
import * as React from "react";

const TABS = [
  { num: "01", label: "Open your seat", href: "#move-01" },
  { num: "02", label: "Back conviction", href: "#move-02" },
  { num: "03", label: "Send your signal", href: "#move-03" },
] as const;

export function Nav() {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const navRef = React.useRef<HTMLElement | null>(null);
  const tabRefs = React.useRef<(HTMLAnchorElement | null)[]>([]);
  const [bar, setBar] = React.useState<{ left: number; width: number } | null>(
    null,
  );

  // Measure the active tab's box relative to the <nav> wrapper so we can
  // drive a single absolutely-positioned underline.
  const measure = React.useCallback(() => {
    const tab = tabRefs.current[activeIdx];
    const nav = navRef.current;
    if (!tab || !nav) return;
    const tRect = tab.getBoundingClientRect();
    const nRect = nav.getBoundingClientRect();
    setBar({ left: tRect.left - nRect.left, width: tRect.width });
  }, [activeIdx]);

  React.useLayoutEffect(() => {
    measure();
  }, [measure]);

  React.useEffect(() => {
    const onResize = () => measure();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [measure]);

  // Sync active tab from the URL hash (deep links + back/forward).
  React.useEffect(() => {
    const sync = () => {
      const i = TABS.findIndex((t) => t.href === window.location.hash);
      if (i !== -1) setActiveIdx(i);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line-2 bg-[color:var(--bg)]/80 backdrop-blur-[5px]">
      <div className="relative mx-auto flex max-w-[1280px] items-center gap-4 sm:gap-8 px-5 sm:px-6 md:px-10 h-[68px]">
        <Link href="#top" className="flex items-center" aria-label="X-Agent">
          <Image
            src="/brand/xagent-horizontal.svg"
            alt="X-Agent"
            width={125}
            height={32}
            priority
            className="h-8 w-auto"
          />
        </Link>

        <nav
          ref={navRef}
          className="hidden md:flex items-center gap-8 ml-2 h-full relative"
        >
          {TABS.map((t, i) => (
            <a
              key={t.num}
              href={t.href}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              onClick={() => setActiveIdx(i)}
              aria-current={i === activeIdx ? "page" : undefined}
              className="relative flex items-center gap-1.5 h-full font-sans text-[14px] group"
            >
              <span className="text-text-4 tnum">{t.num}</span>
              <span className="text-text font-normal">{t.label}</span>
            </a>
          ))}
          {bar && (
            <span
              aria-hidden
              className="absolute -bottom-[1px] left-0 h-[3px] bg-brand pointer-events-none transition-[transform,width] duration-300 ease-out motion-reduce:transition-none"
              style={{
                transform: `translateX(${bar.left}px)`,
                width: `${bar.width}px`,
              }}
            />
          )}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <a
            href="#path"
            className="inline-flex items-center justify-center bg-[color:var(--text)] text-white px-4 h-10 font-sans text-[14px] uppercase tracking-[0.02em] hover:bg-black transition-colors"
          >
            Get Started
          </a>
        </div>
      </div>
    </header>
  );
}
