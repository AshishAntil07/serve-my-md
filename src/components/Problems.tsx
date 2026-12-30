import problems from "../content/problems.json";
import { Icon } from "./Icon";
import { SectionHeading } from "./SectionHeading";

export function Problems() {
  return (
    <section
      id="problems"
      className="scroll-mt-20 border-t border-line/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={problems.eyebrow}
          title={problems.title}
          description={problems.description}
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problems.items.map((item, index) => (
            <article
              key={item.id}
              id={`problem-${item.id}`}
              className="group flex flex-col rounded-2xl border border-line bg-panel/50 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-warm/25 hover:bg-panel/80"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-warm/15 bg-warm/[0.07] text-warm">
                  <Icon name={item.icon} className="h-[18px] w-[18px]" />
                </span>
                <span className="font-mono text-[11px] text-muted/50">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 font-display text-base font-semibold tracking-tight text-ink sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
