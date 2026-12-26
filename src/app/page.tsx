import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ActiviteGithub } from "@/components/ActiviteGithub";
import { Hero } from "@/components/Hero";
import { SiteFooter } from "@/components/SiteFooter";
import { decisions, etapes, histoire, projetsPhares } from "@/content/site";

function LienPage({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-link text-lg">
      {children}
      <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  );
}

export default function HomePage() {
  // Le projet illustré ouvre la section ; les autres suivent en colonnes.
  const vedette = projetsPhares.find((projet) => projet.image);
  const autres = projetsPhares.filter((projet) => projet !== vedette);
  const dernieresEtapes = etapes.slice(-3).reverse();

  return (
    <>
      <Hero />

      <main>
        <section className="section">
          <div className="section-head">
            <h2 className="section-title">Projets choisis</h2>
            <LienPage href="/projets">Tous les projets</LienPage>
          </div>

          {vedette?.image && (
            <article className="grid items-center gap-x-12 gap-y-8 lg:grid-cols-12">
              <Image
                {...vedette.image}
                alt={vedette.image.alt}
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="h-auto w-full rounded-xl border border-[var(--hairline)] lg:col-span-7"
              />
              <div className="lg:col-span-5">
                <h3 className="text-4xl leading-none font-extrabold tracking-[-0.035em] lg:text-5xl">
                  {vedette.nom}
                </h3>
                <p className="mt-5 text-lg leading-relaxed">{vedette.resume}</p>
                <p className="mt-4 font-semibold">{vedette.stack.join(", ")}</p>
                {vedette.liens && (
                  <a
                    href={vedette.liens[0].url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-link mt-3"
                  >
                    {vedette.liens[0].label}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          )}

          <div className="mt-16 grid gap-x-12 gap-y-10 lg:mt-20 lg:grid-cols-3">
            {autres.map((projet) => (
              <article key={projet.nom} className="border-t-2 border-[var(--accent)] pt-5">
                <h3 className="text-2xl font-extrabold tracking-[-0.03em]">{projet.nom}</h3>
                <p className="mt-3 max-w-[60ch] text-lg leading-relaxed">{projet.accroche}</p>
                <p className="mt-3 text-[var(--ink-muted)]">{projet.stack.join(", ")}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="section-title">Comment je travaille</h2>
              <p className="max-w-[44ch] text-lg leading-relaxed text-[var(--ink-muted)]">
                Quatre règles que j’ai apprises sur le terrain, chacune tirée d’un vrai projet.
              </p>
              <div className="mt-5">
                <LienPage href="/approche">Voir mon approche</LienPage>
              </div>
            </div>
            <ul className="lg:col-span-7">
              {decisions.map((decision) => (
                <li
                  key={decision.titre}
                  className="border-b border-[var(--hairline)] py-6 first:pt-0 last:border-b-0 last:pb-0"
                >
                  <h3 className="text-2xl leading-tight font-bold tracking-[-0.02em] lg:text-3xl">
                    {decision.titre}
                  </h3>
                  <p className="mt-1.5 text-[var(--ink-muted)]">{decision.projet}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section">
          <h2 className="section-title">Activité GitHub</h2>
          <ActiviteGithub avecDetail={false} />
        </section>

        <section className="section">
          <div className="section-head">
            <h2 className="section-title">Mon parcours</h2>
            <LienPage href="/histoire">Lire mon histoire</LienPage>
          </div>
          <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
            <p className="max-w-[40ch] text-2xl leading-snug font-medium lg:col-span-5">
              {histoire[histoire.length - 1]}
            </p>
            <ol className="lg:col-span-7">
              {dernieresEtapes.map((etape) => (
                <li
                  key={etape.date}
                  className="grid gap-x-8 gap-y-1 border-b border-[var(--hairline)] py-5 first:pt-0 last:border-b-0 sm:grid-cols-[9rem_1fr]"
                >
                  <p className="text-lg font-bold">{etape.date}</p>
                  <p className="text-lg leading-relaxed">{etape.texte}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="band px-[var(--gutter)] py-[clamp(4rem,9vw,8rem)]">
          <h2 className="page-title max-w-[14ch]">Un projet en tête ?</h2>
          <p className="mt-6 max-w-[46ch] text-xl leading-relaxed text-[var(--ink-muted)]">
            Une application à créer, un système à moderniser, des données à déplacer : parlons-en.
          </p>
          <Link href="/contact" className="hero-button hero-button-primary mt-8">
            Me contacter
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
