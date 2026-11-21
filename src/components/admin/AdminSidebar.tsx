"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/programmes", label: "Programmes" },
  { href: "/admin/tsela/categories", label: "TSELA Categories" },
  { href: "/admin/tsela/editions", label: "TSELA Editions" },
  { href: "/admin/tsela/winners", label: "TSELA Winners" },
  { href: "/admin/tsela/nominees", label: "TSELA Nominees" },
  { href: "/admin/impact", label: "Impact" },
  { href: "/admin/impact-stories", label: "Impact Stories" },
  { href: "/admin/news", label: "News" },
  { href: "/admin/events", label: "Events" },
  { href: "/admin/team", label: "Team" },
  { href: "/admin/partners", label: "Partners" },
  { href: "/admin/media", label: "Media Gallery" },
  { href: "/admin/announcements", label: "Announcements" },
  { href: "/admin/settings", label: "Website Settings" },
  { href: "/admin/messages", label: "Contact Messages" },
  { href: "/admin/users", label: "Users / Admins" },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <>
      <div className="admin-topbar">
        <span>NovaRise Admin</span>
        <button
          type="button"
          className="admin-menu-btn"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={open ? "admin-overlay open" : "admin-overlay"} onClick={() => setOpen(false)} />

      <aside className={open ? "admin-sidebar open" : "admin-sidebar"}>
        <div className="admin-sidebar-head">NovaRise Admin</div>
        <nav className="admin-nav">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={pathname === item.href ? "admin-link active" : "admin-link"}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="admin-sidebar-foot">
          <button type="button" onClick={handleSignOut} className="admin-signout">
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}