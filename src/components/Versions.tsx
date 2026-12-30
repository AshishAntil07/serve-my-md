import versionsData from "../content/versions.json";
import { Icon } from "./Icon";
import { SectionHeading } from "./SectionHeading";

export function Versions() {
  return (
    <section
      id="versions"
      className="scroll-mt-20 border-t border-line/70 bg-panel/20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={versionsData.eyebrow}
          title={versionsData.title}
          description={versionsData.description}
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {versionsData.versions.map((version) => (
            <a
              key={version.id}
              href={version.href}
              className={
                version.featured
                  ? "group rounded-3xl border border-accent/30 bg-gradient-to-br from-accent/[0.08] via-panel/80 to-panel/40 p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 sm:p-8"
                  : "group rounded-3xl border border-line bg-panel/50 p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-muted/35 hover:bg-panel/80 sm:p-8"
              }
            >
              <div className="flex items-center justify-between gap-4">
                <span
                  className={
                    version.featured
                      ? "rounded-full bg-accent px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-canvas"
                      : "rounded-full border border-line px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted"
                  }
                >
                  {version.status}
                </span>
                <span className="font-mono text-xs text-muted">
                  {version.version}
                </span>
              </div>

              <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {version.name}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                {version.description}
              </p>

              <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                {version.cta}
                <Icon
                  name="arrow-right"
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                />
              </span>
            </a>
          ))}
        </div>

        <p className="mt-6 text-sm text-muted/80">{versionsData.footnote}</p>
      </div>
    </section>
  );
}
