import site from "../content/site.json";
import versionsData from "../content/versions.json";
import { Icon } from "./Icon";

export function Nav() {
  const latest =
    versionsData.versions.find((version) => version.featured) ??
    versionsData.versions[0];
  const earlier = versionsData.versions.filter(
    (version) => version.id !== latest?.id,
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-canvas/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-2.5 font-display text-[15px] font-semibold tracking-tight text-ink"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent transition-colors group-hover:bg-accent/15">
            <Icon name="terminal" className="h-4 w-4" />
          </span>
          {site.name}
        </a>

        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Page sections"
        >
          {site.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.nav.github.href}
            target="_blank"
            rel="noreferrer"
            aria-label={site.nav.github.label}
            className="hidden h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm text-muted transition-colors hover:bg-white/5 hover:text-ink sm:flex"
          >
            <Icon name="github" className="h-4 w-4" />
            <span className="hidden lg:inline">{site.nav.github.label}</span>
          </a>

          {earlier.map((version) => (
            <a
              key={version.id}
              href={version.href}
              className="flex h-9 items-center rounded-lg border border-line px-3 text-xs font-medium text-muted transition-colors hover:border-muted/40 hover:text-ink"
            >
              {version.name}
            </a>
          ))}

          {latest && (
            <a
              href={latest.href}
              className="flex h-9 items-center gap-1.5 rounded-lg bg-accent px-3 text-xs font-semibold text-canvas transition-colors hover:bg-accent-strong"
            >
              {latest.name}
              <Icon name="arrow-right" className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
