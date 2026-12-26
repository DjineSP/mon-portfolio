import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { nomComplet, site } from "@/content/site";
import { SiteHeader } from "./SiteHeader";

export function Hero() {
  return (
    <div className="band hero">
      <SiteHeader />

      <div className="hero-text">
        <h1 className="hero-name">{site.nomAffiche}</h1>
        <p className="mt-8 max-w-[26ch] text-2xl leading-snug font-semibold text-balance lg:text-[1.75rem]">
          {site.phrase}
        </p>
        <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-[var(--ink-muted)]">
          {site.intro}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/projets" className="hero-button hero-button-primary">
            Voir mes projets
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link href="/histoire" className="hero-button hero-button-secondary">
            Mon histoire
          </Link>
        </div>
      </div>

      <Image
        src="/images/sinto-pafing-djine.webp"
        alt={`Portrait de ${nomComplet}, lunettes et sweat gris brodé du drapeau et du mot Tchad`}
        width={1086}
        height={1225}
        preload
        fetchPriority="high"
        sizes="(min-width: 1024px) 46vw, 100vw"
        className="hero-portrait"
      />
    </div>
  );
}
