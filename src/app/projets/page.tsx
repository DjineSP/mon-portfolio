import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Lock } from "lucide-react";
import { ActiviteGithub } from "@/components/ActiviteGithub";
import { PageShell } from "@/components/PageShell";
import { autresProjets, projetsPhares } from "@/content/site";

const intro =
  "Des outils pour une université, des marchands, une caisse sociale. Beaucoup de ce code est privé ; je décris ce qu’il fait et ma part.";

export const metadata: Metadata = { title: "Projets", description: intro };

export default function ProjetsPage() {
  return (
    <PageShell titre="Projets" intro={intro}>
      <section className="section" aria-label="Projets principaux">
        <div className="space-y-16 lg:space-y-24">
          {projetsPhares.map((projet) => (
            <article key={projet.nom} className="grid gap-x-12 gap-y-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 className="text-4xl leading-none font-extrabold tracking-[-0.035em] lg:text-5xl">
                  {projet.nom}
                </h2>
                <p className="mt-4 flex items-center gap-2 text-[var(--ink-muted)]">
                  {projet.periode}
                  {projet.visibilite === "Privé" && (
                    <span className="inline-flex items-center gap-1.5">
                      <Lock className="ml-2 size-4" aria-hidden="true" />
                      Code privé
                    </span>
                  )}
                </p>
              </div>
              <div className="lg:col-span-7">
                <p className="max-w-[60ch] text-xl leading-relaxed">{projet.resume}</p>
                <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-[var(--ink-muted)]">
                  {projet.role}
                </p>
                <p className="mt-5 font-semibold">{projet.stack.join(", ")}</p>
                {projet.liens && (
                  <ul className="mt-4 flex flex-wrap gap-x-7">
                    {projet.liens.map((lien) => (
                      <li key={lien.url}>
                        <a href={lien.url} target="_blank" rel="noreferrer" className="text-link">
                          {lien.label}
                          <ArrowUpRight className="size-4" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {projet.image && (
                <Image
                  {...projet.image}
                  alt={projet.image.alt}
                  sizes="(min-width: 1024px) 90vw, 100vw"
                  className="mt-4 h-auto w-full rounded-xl border border-[var(--hairline)] lg:col-span-12"
                />
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Activité GitHub</h2>
        <ActiviteGithub />
      </section>

      <section className="section">
        <h2 className="section-title">Tous les autres</h2>
        <ul>
          {autresProjets.map((projet) => (
            <li
              key={projet.nom}
              className="grid gap-x-8 gap-y-1 border-b border-[var(--hairline)] py-5 lg:grid-cols-12 lg:items-baseline"
            >
              <h3 className="text-lg font-bold lg:col-span-3">
                {projet.url ? (
                  <a href={projet.url} target="_blank" rel="noreferrer" className="text-link">
                    {projet.nom}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                ) : (
                  projet.nom
                )}
              </h3>
              <p className="lg:col-span-5">{projet.resume}</p>
              <p className="text-[var(--ink-muted)] lg:col-span-2">{projet.stack}</p>
              <p className="flex items-center gap-1.5 text-[var(--ink-muted)] lg:col-span-2 lg:justify-end">
                {projet.visibilite === "Privé" && <Lock className="size-3.5" aria-hidden="true" />}
                {projet.visibilite}, {projet.annee}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
