import problemsData from "../content/problems.json";
import solutions from "../content/solutions.json";
import { Icon } from "./Icon";
import { SectionHeading } from "./SectionHeading";

const problemTitles = Object.fromEntries(
  problemsData.items.map((problem) => [problem.id, problem.title]),
);

export function Solutions() {
  return (
    <section
      id="solutions"
      className="scroll-mt-20 border-t border-line/70 bg-panel/20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={solutions.eyebrow}
          title={solutions.title}
          description={solutions.description}
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.items.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col rounded-2xl border border-line bg-canvas/50 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/30 hover:bg-canvas/80"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                <Icon name={item.icon} className="h-[18px] w-[18px]" />
              </span>
              <h3 className="mt-5 font-display text-base font-semibold tracking-tight text-ink sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
              <div className="mt-auto pt-5">
                <p className="flex items-start gap-2 border-t border-line pt-4 font-mono text-[11px] leading-relaxed text-muted/80">
                  <Icon
                    name="arrow-right"
                    className="mt-0.5 h-3 w-3 shrink-0 text-accent"
                  />
                  <span>
                    <span className="text-accent/80">
                      {solutions.solvesLabel}
                    </span>{" "}
                    · {problemTitles[item.id] ?? item.title}
                  </span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
