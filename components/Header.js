import Link from "next/link";
import Button from "./Button";
import NavLinks from "./NavLinks";
import { site } from "@/data/site";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container nav">
        <Link className="wordmark" href="/" aria-label={`${site.name} home`}>
          {site.name}
          <span aria-hidden="true">.</span>
        </Link>
        <NavLinks items={site.nav} />
        <Button href="/contact" variant="ghost" className="nav-cta">
          Start a project
        </Button>
      </div>
    </header>
  );
}
