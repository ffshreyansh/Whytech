import Link from "next/link";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link className="wordmark footer-wordmark" href="/" aria-label={`${site.name} home`}>
            {site.name}
            <span aria-hidden="true">.</span>
          </Link>
          <p className="footer-note">{site.tagline}</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          {site.nav.map(({ href, label }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <p className="footer-legal">{site.legalName} is a temporary name.</p>
      </div>
    </footer>
  );
}
