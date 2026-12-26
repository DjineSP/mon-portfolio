"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail } from "lucide-react";
import { navigation } from "@/content/site";

export function SiteNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Navigation principale" className="hero-nav">
      {navigation.map(({ href, label }) => {
        const courant = pathname === href ? "page" : undefined;
        return href === "/contact" ? (
          <Link
            key={href}
            href={href}
            aria-label={label}
            aria-current={courant}
            title={label}
            className="hero-nav-contact"
          >
            <Mail className="size-5" aria-hidden="true" />
          </Link>
        ) : (
          <Link key={href} href={href} aria-current={courant} className="hero-nav-link">
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
