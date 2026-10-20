"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/programmes", label: "Programmes" },
  { href: "/admin/tsela/categories", label: "TSELA Categories" },
  { href: "/admin/tsela/editions", label: "TSELA Editions" },
  { href: "/admin/tsela/winners", label: "TSELA Winners" },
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

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <aside
      style={{
        width: "240px",
        minHeight: "100vh",
        background: "#1C1C1C",
        color: "#F7F3EA",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ padding: "1.5rem", borderBottom: "1px solid rgba(247,243,234,0.1)" }}>
        <div style={{ fontWeight: 600, fontSize: "1.1rem" }}>NovaRise Admin</div>
      </div>
      <nav style={{ flex: 1, padding: "1rem 0", overflowY: "auto" }}>
        {NAV.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: "block",
                padding: "0.75rem 1.5rem",
                color: active ? "#C8A96B" : "#F7F3EA",
                background: active ? "rgba(200,169,107,0.1)" : "transparent",
                fontSize: "0.9rem",
                fontWeight: active ? 600 : 400,
              }}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div style={{ padding: "1.5rem", borderTop: "1px solid rgba(247,243,234,0.1)" }}>
        <button
          onClick={handleSignOut}
          style={{
            width: "100%",
            padding: "0.625rem",
            background: "transparent",
            border: "1px solid rgba(247,243,234,0.2)",
            color: "#F7F3EA",
            cursor: "pointer",
          }}
        >
          Sign Out
        </button>
      </div>
    </aside>
  );
}