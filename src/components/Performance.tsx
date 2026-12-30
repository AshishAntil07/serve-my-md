import performanceData from "../content/performance.json";
import { Icon } from "./Icon";
import { SectionHeading } from "./SectionHeading";

const benchmark = performanceData.benchmark;
const markerPosition = Math.min(
  100,
  Math.max(
    0,
    ((benchmark.averageSeconds - benchmark.minSeconds) /
      (benchmark.maxSeconds - benchmark.minSeconds)) *
      100,
  ),
);

export function Performance() {
  return (
    <section
      id="performance"
      className="scroll-mt-20 border-t border-line/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={performanceData.eyebrow}
          title={performanceData.title}
          description={performanceData.description}
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
          <div className="relative overflow-hidden rounded-3xl border border-accent/20 bg-gradient-to-br from-accent/[0.08] via-panel/80 to-panel/40 p-7 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              {benchmark.label}
            </p>
            <p className="mt-5 font-display text-6xl font-semibold leading-none tracking-tight text-accent sm:text-7xl">
              {benchmark.headline}
            </p>
            <p className="mt-3 text-sm text-muted">
              {benchmark.headlineLabel}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-line bg-canvas/60 px-3 py-1 font-mono text-xs text-ink">
                {benchmark.runs} {benchmark.runsUnit}
              </span>
              <span className="rounded-full border border-line bg-canvas/60 px-3 py-1 font-mono text-xs text-ink">
                {benchmark.range}
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-3xl border border-line bg-panel/60 p-7 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                  {benchmark.rangeTitle}
                </p>
                <p className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
                  {benchmark.range}
                </p>
              </div>
              <p className="font-mono text-xs text-accent">
                {benchmark.markerLabel}
              </p>
            </div>

            <div className="mt-8">
              <div className="relative h-2.5 rounded-full bg-line">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-accent/25 via-accent/60 to-warm/50" />
                <div
                  className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-canvas bg-accent shadow-[0_0_18px_-2px_var(--color-accent)]"
                  style={{ left: `${markerPosition}%` }}
                />
              </div>
              <div className="mt-3 flex justify-between font-mono text-xs text-muted">
                <span>{benchmark.minLabel}</span>
                <span>{benchmark.maxLabel}</span>
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-muted">
              {benchmark.caption}
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {performanceData.pillars.map((pillar) => (
            <article
              key={pillar.id}
              className="rounded-2xl border border-line bg-panel/50 p-6 sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                  <Icon name={pillar.icon} className="h-[18px] w-[18px]" />
                </span>
                <h3 className="font-display text-lg font-semibold text-ink">
                  {pillar.title}
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {pillar.description}
              </p>
              <ul className="mt-5 space-y-2.5">
                {pillar.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-ink/85"
                  >
                    <Icon
                      name="check"
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
          {performanceData.stats.map((stat) => (
            <div key={stat.label} className="bg-panel/70 px-5 py-5">
              <p className="font-display text-2xl font-semibold text-ink">
                {stat.value}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
