"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

type NavLink = {
  href: string;
  label: string;
  children?: { href: string; label: string }[];
};

const LINKS: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programmes", label: "Programmes" },
  {
    href: "/tsela",
    label: "TSELA",
    children: [
      { href: "/tsela", label: "TSELA Awards" },
      { href: "/tsela/nominees", label: "Nominees" },
    ],
  },
  { href: "/impact", label: "Impact" },
  { href: "/partners", label: "Partners" },
  { href: "/media", label: "Media" },
  { href: "/events", label: "Events" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpen(false);
    setDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setDropdown(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDropdown(null);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const linkClass = (href: string) =>
    "text-sm font-medium hover:text-charcoal " + (isActive(pathname, href) ? "text-charcoal" : "text-slate");

  return (
    <header className="sticky top-0 z-50 border-b border-charcoal/10 bg-ivory/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-wrap items-center justify-between px-6 py-5">
        <Link href="/" className="font-display text-lg font-semibold">
          NOVARISE AFRICA
        </Link>

        <nav ref={navRef} className="hidden items-center gap-6 xl:flex">
          {LINKS.map((link) =>
            link.children ? (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => setDropdown(link.label)}
                onMouseLeave={() => setDropdown(null)}
              >
                <div className="flex items-center gap-1">
                  <Link href={link.href} className={linkClass(link.href)}>
                    {link.label}
                  </Link>
                  <button
                    type="button"
                    aria-label={"Toggle " + link.label + " menu"}
                    aria-expanded={dropdown === link.label}
                    onClick={() => setDropdown(dropdown === link.label ? null : link.label)}
                    className="p-1 text-slate hover:text-charcoal"
                  >
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 10 10"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className={"transition-transform duration-200 " + (dropdown === link.label ? "rotate-180" : "")}
                    >
                      <path d="M1 3l4 4 4-4" />
                    </svg>
                  </button>
                </div>

                {dropdown === link.label && (
                  <div className="absolute left-0 top-full pt-3">
                    <div className="min-w-[200px] rounded-sm border border-charcoal/10 bg-ivory py-2 shadow-md">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setDropdown(null)}
                          className={
                            "block px-5 py-2.5 text-sm font-medium hover:bg-ivory-dim hover:text-charcoal " +
                            (pathname === child.href ? "text-charcoal" : "text-slate")
                          }
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link key={link.href} href={link.href} className={linkClass(link.href)}>
                {link.label}
              </Link>
            )
          )}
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
              <div key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-charcoal/10 py-3 text-sm text-slate"
                >
                  {link.label}
                </Link>
                {link.children
                  ?.filter((child) => child.href !== link.href)
                  .map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => setOpen(false)}
                      className="block border-b border-charcoal/10 py-3 pl-6 text-sm text-slate"
                    >
                      {child.label}
                    </Link>
                  ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}