import { LEADERBOARD } from "@/lib/leaderboard";

export function TodaysCurators() {
  return (
    <section id="leaderboard" className="py-16 md:py-20">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="flex items-end justify-between gap-4 flex-wrap mb-8">
          <h2 className="font-sans text-[32px] md:text-[44px] font-medium tracking-[-0.02em] leading-[1.05] text-text">
            Today&apos;s curators
          </h2>
          <span className="font-sans text-[12px] uppercase tracking-[0.04em] text-text-3 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse" />
            snapshot · 1h ago
          </span>
        </div>

        <div className="surface overflow-x-auto">
          <table className="w-full min-w-[640px] font-sans text-[14px]">
            <thead>
              <tr className="bg-bg-2 border-b border-line-2">
                <Th className="w-16">#</Th>
                <Th>curator</Th>
                <Th align="right">points</Th>
                <Th align="right">pulse</Th>
                <Th align="right">copy</Th>
              </tr>
            </thead>
            <tbody>
              {LEADERBOARD.map((row) => (
                <tr
                  key={row.rank}
                  className="border-b border-line-2 last:border-b-0"
                >
                  <td className="px-5 py-4">
                    <span className="font-sans text-[18px] font-medium text-text tnum">
                      {row.rank}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-text">{row.addr}</span>
                    {row.tag === "lead" && (
                      <span className="ml-3 text-[11px] uppercase tracking-[0.06em] text-brand-2">
                        lead curator
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-right text-text tnum">
                    {row.points.toLocaleString()}
                  </td>
                  <td className="px-5 py-4 text-right text-text-2 tnum">
                    {row.streak}/7
                  </td>
                  <td className="px-5 py-4 text-right">
                    {row.backed ? (
                      <span className="text-text">Yes</span>
                    ) : (
                      <span className="text-text-4">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Th({
  children,
  align = "left",
  className = "",
}: {
  children: React.ReactNode;
  align?: "left" | "right";
  className?: string;
}) {
  return (
    <th
      className={`px-5 py-3 text-${align} text-[12px] uppercase tracking-[0.06em] text-text-3 font-normal ${className}`}
    >
      {children}
    </th>
  );
}
