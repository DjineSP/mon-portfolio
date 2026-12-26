import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { contacts } from "@/content/site";

const intro =
  "Un projet, une question, une idée à tester ? Le plus simple est de m’écrire directement.";

export const metadata: Metadata = { title: "Contact", description: intro };

export default function ContactPage() {
  return (
    <PageShell titre="Contact" intro={intro}>
      <section className="section" aria-label="Moyens de contact">
        <ul>
          {contacts.map((contact) => (
            <li key={contact.url} className="border-b border-[var(--hairline)]">
              <a
                href={contact.url}
                {...(contact.url.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-7 hover:text-[var(--accent)]"
              >
                <span className="text-3xl font-extrabold tracking-[-0.03em] lg:text-5xl">
                  {contact.label}
                </span>
                <span className="inline-flex items-center gap-2 text-xl">
                  {contact.detail}
                  <ArrowUpRight className="size-5" aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
