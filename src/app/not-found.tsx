import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section">
      <h1 className="section-title">Cette page n’existe pas</h1>
      <Link
        href="/"
        className="text-lg font-semibold text-[var(--accent)] underline underline-offset-4"
      >
        Revenir à l’accueil
      </Link>
    </main>
  );
}
