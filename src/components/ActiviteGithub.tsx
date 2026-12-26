import { ArrowUpRight } from "lucide-react";
import { githubUrl } from "@/content/site";
import { getActivite } from "@/lib/github";

const PAS = 14;
const COTE = 11;
const GAUCHE = 30;
const HAUT = 20;

const format = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("fr-FR", { timeZone: "UTC", ...options }).format(new Date(date));

const contributions = (n: number) => `${n} contribution${n > 1 ? "s" : ""}`;

export async function ActiviteGithub({ avecDetail = true }: { avecDetail?: boolean }) {
  const jours = await getActivite();

  const lien = (
    <a href={githubUrl} target="_blank" rel="noreferrer" className="text-link">
      Voir mon profil GitHub
      <ArrowUpRight className="size-4" aria-hidden="true" />
    </a>
  );
  if (!jours) return lien;

  const decalage = new Date(jours[0].date).getUTCDay();
  const total = jours.reduce((somme, jour) => somme + jour.total, 0);
  const actifs = jours.filter((jour) => jour.total > 0).length;
  const semaines = Math.ceil((jours.length + decalage) / 7);
  const largeur = GAUCHE + semaines * PAS;

  const mois = new Map<string, { total: number; colonne: number }>();
  jours.forEach((jour, index) => {
    const cle = jour.date.slice(0, 7);
    const colonne = Math.floor((index + decalage) / 7);
    const courant = mois.get(cle) ?? { total: 0, colonne };
    mois.set(cle, { ...courant, total: courant.total + jour.total });
  });
  // Un mois entamé en toute fin ou tout début de grille n'a pas la place pour son nom.
  const entrees = [...mois];
  const etiquettes = entrees.filter(
    ([, m], i) => (entrees[i + 1]?.[1].colonne ?? semaines) - m.colonne >= 3,
  );

  return (
    <div>
      <p className="max-w-[60ch] text-lg leading-relaxed">
        <strong className="font-bold">
          {total.toLocaleString("fr-FR").replace("\u202f", "\u00a0")} contributions
        </strong>{" "}
        en un an, réparties sur {actifs} jours.
      </p>

      <div
        className="mt-8 overflow-x-auto pb-2"
        tabIndex={0}
        role="group"
        aria-label="Calendrier des contributions, défilable"
      >
        <svg
          viewBox={`0 0 ${largeur} ${HAUT + 7 * PAS}`}
          className="block w-full min-w-[44rem]"
          role="img"
          aria-label={`Calendrier : ${total} contributions en un an. ${avecDetail ? "Le détail par mois est dans le tableau." : "Le détail par mois est sur la page Projets."}`}
        >
          {etiquettes.map(([cle, m]) => (
            <text key={cle} x={GAUCHE + m.colonne * PAS} y={11} className="activity-label">
              {format(`${cle}-01`, { month: "short" })}
            </text>
          ))}
          {["lun.", "mer.", "ven."].map((nom, i) => (
            <text key={nom} x={0} y={HAUT + (i * 2 + 1) * PAS + 9} className="activity-label">
              {nom}
            </text>
          ))}
          {jours.map((jour, index) => {
            const place = index + decalage;
            return (
              <rect
                key={jour.date}
                x={GAUCHE + Math.floor(place / 7) * PAS}
                y={HAUT + (place % 7) * PAS}
                width={COTE}
                height={COTE}
                rx={2.5}
                className={`activity-${jour.niveau}`}
              >
                <title>{`${contributions(jour.total)}, ${format(jour.date, { dateStyle: "long" })}`}</title>
              </rect>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
        <p className="flex items-center gap-1.5 text-sm text-[var(--ink-muted)]">
          Moins
          {[0, 1, 2, 3, 4].map((niveau) => (
            <svg key={niveau} viewBox="0 0 11 11" className="size-3" aria-hidden="true">
              <rect width="11" height="11" rx="2.5" className={`activity-${niveau}`} />
            </svg>
          ))}
          Plus
        </p>
        {lien}
      </div>

      {avecDetail && (
        <details className="mt-4">
          <summary className="w-fit cursor-pointer py-2 font-semibold">Détail par mois</summary>
          <table className="mt-3 w-full max-w-sm">
            <thead className="sr-only">
              <tr>
                <th scope="col">Mois</th>
                <th scope="col">Contributions</th>
              </tr>
            </thead>
            <tbody>
              {entrees.map(([cle, m]) => (
                <tr key={cle} className="border-b border-[var(--hairline)]">
                  <th scope="row" className="py-2 text-left font-normal">
                    {format(`${cle}-01`, { month: "long", year: "numeric" })}
                  </th>
                  <td className="py-2 text-right font-semibold tabular-nums">{m.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      )}
    </div>
  );
}
