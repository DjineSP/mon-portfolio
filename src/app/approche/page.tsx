import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { decisions, outils } from "@/content/site";

const intro =
  "Ma façon de travailler se voit mieux dans mes décisions que dans des slogans. En voici quatre, prises sur de vrais projets.";

export const metadata: Metadata = { title: "Approche", description: intro };

export default function ApprochePage() {
  return (
    <PageShell titre="Approche" intro={intro}>
      <section className="section" aria-label="Décisions">
        <div className="space-y-14 lg:space-y-20">
          {decisions.map((decision) => (
            <article key={decision.titre} className="grid gap-x-12 gap-y-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 className="text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] lg:text-4xl">
                  {decision.titre}
                </h2>
                <p className="mt-3 text-[var(--ink-muted)]">{decision.projet}</p>
              </div>
              <div className="max-w-[60ch] space-y-4 text-lg leading-relaxed lg:col-span-7">
                <p className="text-[var(--ink-muted)]">{decision.probleme}</p>
                <p className="text-xl leading-relaxed font-medium">{decision.choix}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Mes outils</h2>
        <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {outils.map((outil) => (
            <div key={outil.usage}>
              <dt className="text-[var(--ink-muted)]">{outil.usage}</dt>
              <dd className="mt-1 text-xl font-semibold">{outil.noms}</dd>
            </div>
          ))}
        </dl>
      </section>
    </PageShell>
  );
}
