import Link from "next/link";
import type { ContactSettings } from "@/lib/content-types";

type SiteFooterProps = {
  contact: ContactSettings;
};

export function SiteFooter({ contact }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="footer-social-row">
        {contact.socials.map((social) => (
          <a
            key={`${social.label}-${social.url}`}
            href={social.url}
            target="_blank"
            rel="noreferrer"
            className="footer-icon"
            aria-label={social.label}
          >
            {social.label.slice(0, 1).toUpperCase()}
          </a>
        ))}
      </div>
      <p className="footer-meta">
        <a href={`mailto:${contact.publicEmail}`}>{contact.publicEmail}</a> ·{" "}
        <Link href="/studio">Studio</Link>
      </p>
    </footer>
  );
}
