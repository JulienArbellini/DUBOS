import Link from "next/link";
import type { GlobalSettings } from "@/lib/content-types";

type SiteHeaderProps = {
  settings: GlobalSettings;
  preview: boolean;
};

export function SiteHeader({ settings, preview }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <nav aria-label="Navigation principale" className="site-nav">
        {settings.navLinks.map((link) => (
          <Link key={`${link.label}-${link.href}`} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>

      <span className="cart-pill" aria-label="Panier">
        0
      </span>

      {preview ? (
        <div className="preview-banner">
          Mode preview actif · <Link href="/api/draft/disable">desactiver</Link>
        </div>
      ) : null}
    </header>
  );
}
