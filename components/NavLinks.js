"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLinks({ items }) {
  const pathname = usePathname();

  return (
    <nav className="nav-links" aria-label="Main navigation">
      {items.map(({ href, label }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link key={href} href={href} aria-current={active ? "page" : undefined}>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
