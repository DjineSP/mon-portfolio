import Link from "next/link";
import { navigation, nomComplet } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-x-10 gap-y-3 border-t border-[var(--hairline)] px-[var(--gutter)] py-6 text-[var(--ink-muted)]">
      <p>{nomComplet}</p>
      <ul className="flex flex-wrap gap-x-6">
        {navigation.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className="inline-flex min-h-11 items-center underline-offset-4 hover:text-[var(--ink)] hover:underline"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </footer>
  );
}
