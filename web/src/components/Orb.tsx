import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

import constants from '@shared/constants.json' with { type: 'json' };
import { useBaseStore } from '@/store/base.store';

interface Issue {
  attribute: string;
  label: string;
  description: string;
  occurrence: number;
}

const dataAttributes = Object.entries(
  constants.DataAttributes as Record<string, string>
).filter(([key]) => !key.startsWith('_comment'));

const descriptions = constants.DataAttributeDescriptions as Record<
  string,
  string
>;

function getLabel(attribute: string) {
  return attribute.replace(/^data-/, '').replace(/-/g, ' ');
}

function getDescription(key: string, attribute: string, value: string) {
  const template = descriptions[key] ?? `${getLabel(attribute)}: {{value}}`;

  // Use a function replacement so characters like `$&` in the value stay intact.
  return template.replace(/\{\{[^}]+\}\}/g, () => value);
}

function findIssues(content: string): Array<Issue> {
  if (!content) return [];

  const document = new DOMParser().parseFromString(content, 'text/html');
  const occurrences: Record<string, number> = {};
  const issues: Array<Issue> = [];

  document.body.querySelectorAll('*').forEach((element) => {
    for (const [key, attribute] of dataAttributes) {
      if (!element.hasAttribute(attribute)) continue;

      const occurrence = occurrences[attribute] ?? 0;
      occurrences[attribute] = occurrence + 1;

      const value = element.getAttribute(attribute) ?? '';

      issues.push({
        attribute,
        label: getLabel(attribute),
        description: getDescription(key, attribute, value),
        occurrence
      });
    }
  });

  return issues;
}

function focusIssue(issue: Issue) {
  const article = document.querySelector<HTMLElement>('.main-article');
  if (!article) return;

  const elements = article.querySelectorAll<HTMLElement>(
    `[${issue.attribute}]`
  );
  if (issue.occurrence >= elements.length) return;

  const element = elements[issue.occurrence];

  element.scrollIntoView({ behavior: 'smooth', block: 'center' });

  const previousOutline = element.style.outline;
  const previousOutlineOffset = element.style.outlineOffset;

  element.style.outline = '2px solid var(--destructive)';
  element.style.outlineOffset = '3px';

  window.setTimeout(() => {
    element.style.outline = previousOutline;
    element.style.outlineOffset = previousOutlineOffset;
  }, 1600);
}

export default function Orb() {
  const currentRoute = useBaseStore((store) => store.currentRoute);
  const issues = useMemo(
    () => findIssues(currentRoute?.content ?? ''),
    [currentRoute?.content]
  );

  const [open, setOpen] = useState(false);
  const orbRef = useRef<HTMLButtonElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [currentRoute?.path, issues.length]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;

      if (popupRef.current?.contains(target)) return;
      if (orbRef.current?.contains(target)) return;

      setOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('pointerdown', handlePointerDown, true);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown, true);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  if (!issues.length) return null;

  const countLabel = `${issues.length} ${issues.length === 1 ? 'issue' : 'issues'}`;

  return createPortal(
    <>
      <button
        ref={orbRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={`${countLabel} on this page`}
        aria-expanded={open}
        aria-haspopup="dialog"
        title={`${countLabel} on this page`}
        className="fixed bottom-10 right-10 z-100 flex size-10 cursor-pointer items-center justify-center rounded-full bg-destructive text-sm font-semibold text-destructive-foreground shadow-lg transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring focus:rounded-full! focus-visible:ring-offset-background"
      >
        {issues.length}
      </button>

      {open && (
        <div
          ref={popupRef}
          role="dialog"
          aria-label="Page issues"
          className="fixed bottom-24 right-10 z-100 flex h-125 max-h-[calc(100dvh-128px)] w-87.5 max-w-[calc(100vw-96px)] flex-col overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground shadow-xl"
        >
          <div className="flex items-start justify-between gap-3 border-b border-border px-4 py-3">
            <div>
              <h2 className="text-sm font-semibold">Issues</h2>
              <p className="text-xs text-muted-foreground">
                {countLabel} on this page
              </p>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close issues"
              className="cursor-pointer rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>

          <ul className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2">
            {issues.map((issue) => (
              <li key={`${issue.attribute}-${issue.occurrence}`}>
                <button
                  type="button"
                  onClick={() => focusIssue(issue)}
                  className="w-full cursor-pointer rounded-md px-3 py-2.5 text-left transition-colors hover:bg-muted focus-visible:bg-muted"
                >
                  <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-destructive">
                    {issue.label}
                  </span>
                  <span className="block wrap-break-word text-sm leading-snug">
                    {issue.description}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>,
    document.body
  );
}
