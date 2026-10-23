"use client";

import Link from "next/link";
import { useState } from "react";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programmes", label: "Programmes" },
  { href: "/tsela", label: "TSELA" },
  { href: "/impact", label: "Impact" },
  { href: "/partners", label: "Partners" },
  { href: "/media", label: "Media" },
  { href: "/events", label: "Events" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-charcoal/10 bg-ivory/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-wrap items-center justify-between px-6 py-5">
        <Link href="/" className="font-display text-lg font-semibold">
          NOVARISE AFRICA
        </Link>

        <nav className="hidden items-center gap-6 xl:flex">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-slate hover:text-charcoal">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/partners" className="hidden rounded-sm bg-gold px-5 py-2.5 text-sm font-semibold text-charcoal xl:inline-flex">
            Partner With Us
          </Link>
          <button className="flex flex-col gap-1.5 xl:hidden" onClick={() => setOpen((v) => !v)} aria-label="Menu">
            <span className="h-[1.5px] w-5 bg-charcoal" />
            <span className="h-[1.5px] w-5 bg-charcoal" />
            <span className="h-[1.5px] w-5 bg-charcoal" />
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-charcoal/10 px-6 pb-6 xl:hidden">
          <div className="flex flex-col">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-charcoal/10 py-3 text-sm text-slate"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}