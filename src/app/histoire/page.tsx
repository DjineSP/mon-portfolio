import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { devise, etapes, histoire } from "@/content/site";

export const metadata: Metadata = { title: "Histoire", description: histoire[0] };

export default function HistoirePage() {
  return (
    <PageShell titre="Histoire" intro={devise}>
      <section className="section" aria-label="Présentation">
        <div className="max-w-[60ch] space-y-6 text-xl leading-relaxed">
          {histoire.map((paragraphe) => (
            <p key={paragraphe}>{paragraphe}</p>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Les étapes</h2>
        <ol>
          {etapes.map((etape) => (
            <li
              key={etape.date}
              className="grid gap-x-12 gap-y-1 border-b border-[var(--hairline)] py-6 lg:grid-cols-12"
            >
              <p className="text-lg font-bold lg:col-span-3">{etape.date}</p>
              <p className="max-w-[60ch] text-lg leading-relaxed lg:col-span-9">{etape.texte}</p>
            </li>
          ))}
        </ol>
      </section>
    </PageShell>
  );
}
