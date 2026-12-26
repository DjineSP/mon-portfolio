import Image from "next/image";
import Link from "next/link";
import { SiteNav } from "./SiteNav";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  return (
    <header className="hero-header">
      <Link href="/" aria-label="Accueil" className="rounded-full">
        <Image
          src="/images/logo-mineral.png"
          alt=""
          width={48}
          height={48}
          className="size-12 rounded-full"
        />
      </Link>
      <SiteNav />
      <ThemeToggle />
    </header>
  );
}
