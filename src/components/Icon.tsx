import {
  ArrowRight,
  Check,
  FileCheck,
  FileCode,
  Github,
  Globe,
  Hammer,
  Hourglass,
  Link,
  Rocket,
  Route,
  Search,
  Settings,
  Terminal,
  Zap,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  "arrow-right": ArrowRight,
  check: Check,
  "file-check": FileCheck,
  "file-code": FileCode,
  github: Github,
  globe: Globe,
  hammer: Hammer,
  hourglass: Hourglass,
  link: Link,
  rocket: Rocket,
  route: Route,
  search: Search,
  settings: Settings,
  terminal: Terminal,
  zap: Zap,
};

export function Icon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Glyph = icons[name] ?? Check;
  return <Glyph aria-hidden="true" className={className} />;
}
