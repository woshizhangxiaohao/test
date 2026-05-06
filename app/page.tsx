"use client";

import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { CuratorPath } from "@/components/CuratorPath";
import { HowPointsAccrue } from "@/components/HowPointsAccrue";
import { TodaysCurators } from "@/components/TodaysCurators";
import { Manifesto } from "@/components/Manifesto";
import { Footer } from "@/components/Footer";
import { useCurator } from "@/lib/use-curator";

export default function Page() {
  const { state, dispatch, derived } = useCurator();

  return (
    <>
      <Nav />
      <main className="flex-1">
        {/* First screen (lg+ only — at md the 2-col cards take 2 rows, not 1): Hero centered, Stats anchored 20px from bottom (Figma 800px viewport spec) */}
        <div className="lg:min-h-[calc(100svh-68px)] lg:flex lg:flex-col">
          <Hero />
          <Stats state={state} derived={derived} />
        </div>
        <CuratorPath state={state} derived={derived} dispatch={dispatch} />
        <HowPointsAccrue state={state} derived={derived} />
        <TodaysCurators />
        <Manifesto />
      </main>
      <Footer />
    </>
  );
}
