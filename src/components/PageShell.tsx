import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

interface PageShellProps {
  titre: string;
  intro: string;
  children: React.ReactNode;
}

/** Gabarit des pages intérieures : bandeau vert, contenu, pied de page. */
export function PageShell({ titre, intro, children }: PageShellProps) {
  return (
    <div className="flex min-h-svh flex-col">
      <div className="band">
        <SiteHeader />
        <div className="page-heading">
          <h1 className="page-title">{titre}</h1>
          <p className="mt-5 max-w-[52ch] text-xl leading-relaxed text-[var(--ink-muted)]">
            {intro}
          </p>
        </div>
      </div>
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
