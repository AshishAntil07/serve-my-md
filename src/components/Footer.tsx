import site from "../content/site.json";
import versionsData from "../content/versions.json";

export function Footer() {
  const { copyright, links, note } = site.footer;

  return (
    <footer className="border-t border-line/70 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-sm font-semibold text-ink">
              {site.name}
            </p>
            <p className="mt-1 text-sm text-muted">{note}</p>
          </div>

          <nav
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted"
            aria-label="Footer"
          >
            {versionsData.versions.map((version) => (
              <a
                key={version.id}
                href={version.href}
                className="transition-colors hover:text-ink"
              >
                {version.name}
              </a>
            ))}
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="border-t border-line/60 pt-6 text-xs text-muted">
          <p>
            {copyright.symbol} {copyright.year}{" "}
            <a
              href={copyright.url}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-ink/80 underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent/50"
            >
              {copyright.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
