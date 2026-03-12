import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-section">
      <h1>Page introuvable</h1>
      <p className="lead">
        Cette URL n&apos;existe pas sur la nouvelle version du site.
      </p>
      <p>
        <Link href="/">Retour a l&apos;accueil</Link>
      </p>
    </section>
  );
}
