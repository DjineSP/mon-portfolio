import { cacheLife } from "next/cache";
import { githubUser } from "@/content/site";

export interface Jour {
  date: string;
  niveau: number;
  total: number;
}

/**
 * Lit le calendrier public du profil GitHub, sans jeton.
 * Renvoie null si GitHub ne répond pas ou change son format : la page masque alors le graphe.
 */
export async function getActivite(): Promise<Jour[] | null> {
  "use cache";
  try {
    const reponse = await fetch(`https://github.com/users/${githubUser}/contributions`, {
      signal: AbortSignal.timeout(8000),
    });
    if (!reponse.ok) throw new Error(`GitHub a répondu ${reponse.status}`);
    const html = await reponse.text();

    const totaux = new Map<string, number>();
    for (const [, id, texte] of html.matchAll(/<tool-tip[^>]*\sfor="([^"]+)"[^>]*>([^<]*)/g)) {
      totaux.set(id, Number.parseInt(texte.replaceAll(",", ""), 10) || 0);
    }

    const jours: Jour[] = [];
    for (const [balise] of html.matchAll(/<td[^>]*data-date[^>]*>/g)) {
      const attribut = (nom: string) => balise.match(new RegExp(`\\s${nom}="([^"]*)"`))?.[1];
      const date = attribut("data-date");
      const total = totaux.get(attribut("id") ?? "");
      if (!date || total === undefined) throw new Error("Format du calendrier inattendu");
      jours.push({ date, niveau: Number(attribut("data-level")), total });
    }
    if (jours.length < 300) throw new Error("Calendrier incomplet");

    cacheLife("hours");
    return jours.sort((a, b) => a.date.localeCompare(b.date));
  } catch (erreur) {
    console.error("Activité GitHub indisponible :", erreur);
    cacheLife("minutes");
    return null;
  }
}
