import hero from "../content/hero.json";
import { Icon } from "./Icon";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[32rem] w-[52rem] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-3xl" />
        <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-warm/[0.05] blur-3xl" />
        <div className="hero-grid absolute inset-0 opacity-60" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-28 lg:pt-28">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/70 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            {hero.eyebrow}
          </p>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {hero.title.lead}{" "}
            <span className="text-accent">{hero.title.accent}</span>
            <br />
            <span className="text-muted">{hero.title.tail}</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {hero.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={hero.primaryCta.href}
              className="group inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-canvas transition-all hover:bg-accent-strong hover:shadow-[0_0_30px_-8px_var(--color-accent)]"
            >
              {hero.primaryCta.label}
              <Icon
                name="arrow-right"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a
              href={hero.secondaryCta.href}
              className="inline-flex h-11 items-center rounded-xl border border-line bg-panel/40 px-5 text-sm font-medium text-ink transition-colors hover:border-muted/40 hover:bg-panel"
            >
              {hero.secondaryCta.label}
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            {hero.highlights.map((highlight) => (
              <li key={highlight} className="flex items-center gap-2">
                <Icon name="check" className="h-3.5 w-3.5 text-accent" />
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <div className="overflow-hidden rounded-2xl border border-line bg-panel/80 shadow-2xl shadow-black/30">
            <div className="flex items-center justify-between border-b border-line/80 bg-panel-2/60 px-4 py-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#f87171]/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#34d399]/70" />
              </div>
              <span className="font-mono text-xs text-muted/80">
                {hero.terminal.title}
              </span>
              <span className="w-10" aria-hidden="true" />
            </div>

            <div className="space-y-2.5 p-5 font-mono text-[12.5px] leading-relaxed sm:text-sm">
              {hero.terminal.lines.map((line, index) =>
                "output" in line ? (
                  <p key={index} className="flex items-start gap-2.5 text-accent/90">
                    <Icon
                      name="check"
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                    />
                    <span>{line.output}</span>
                  </p>
                ) : (
                  <p key={index} className="text-ink/90">
                    <span className="mr-2 select-none text-accent">
                      {line.prompt}
                    </span>
                    {line.text}
                  </p>
                ),
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {hero.quickFacts.map((fact) => (
              <div key={fact.label} className="bg-panel/70 px-4 py-4">
                <p className="font-display text-xl font-semibold text-ink sm:text-2xl">
                  {fact.value}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-muted">
                  {fact.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
