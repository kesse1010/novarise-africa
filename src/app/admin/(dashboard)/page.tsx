import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

async function getCounts() {
  const supabase = await createClient();

  const [
    messages,
    news,
    events,
    programmes,
    team,
    partners,
    categories,
    media,
    announcements,
  ] = await Promise.all([
    supabase.from("contact_messages").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("news").select("id", { count: "exact", head: true }).eq("published", true),
    supabase
      .from("events")
      .select("id", { count: "exact", head: true })
      .eq("published", true)
      .gte("event_date", new Date().toISOString().slice(0, 10)),
    supabase.from("programmes").select("id", { count: "exact", head: true }).eq("published", true),
    supabase.from("team_members").select("id", { count: "exact", head: true }).eq("published", true),
    supabase.from("partners").select("id", { count: "exact", head: true }).eq("published", true),
    supabase.from("tsela_categories").select("id", { count: "exact", head: true }).eq("published", true),
    supabase.from("media").select("id", { count: "exact", head: true }),
    supabase.from("announcements").select("id", { count: "exact", head: true }).eq("active", true),
  ]);

  return {
    newMessages: messages.count ?? 0,
    publishedArticles: news.count ?? 0,
    upcomingEvents: events.count ?? 0,
    programmes: programmes.count ?? 0,
    teamMembers: team.count ?? 0,
    partners: partners.count ?? 0,
    tselaCategories: categories.count ?? 0,
    mediaItems: media.count ?? 0,
    activeAnnouncements: announcements.count ?? 0,
  };
}

export default async function AdminDashboardPage() {
  const counts = await getCounts();

  const cards = [
    { label: "New Contact Messages", value: counts.newMessages, href: "/admin/messages" },
    { label: "Published Articles", value: counts.publishedArticles, href: "/admin/news" },
    { label: "Upcoming Events", value: counts.upcomingEvents, href: "/admin/events" },
    { label: "Active Programmes", value: counts.programmes, href: "/admin/programmes" },
    { label: "Team Members", value: counts.teamMembers, href: "/admin/team" },
    { label: "Partners", value: counts.partners, href: "/admin/partners" },
    { label: "TSELA Categories", value: counts.tselaCategories, href: "/admin/tsela/categories" },
    { label: "Media Items", value: counts.mediaItems, href: "/admin/media" },
    { label: "Active Announcements", value: counts.activeAnnouncements, href: "/admin/announcements" },
  ];

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 600, marginBottom: "0.25rem", color: "#1C1C1C" }}>
        Dashboard
      </h1>
      <p style={{ color: "#59616A", marginBottom: "2rem" }}>
        Overview of NovaRise Africa&apos;s website content.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))",
          gap: "1rem",
        }}
      >
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            style={{
              display: "block",
              background: "linear-gradient(145deg, #1C1C1C 0%, #2A2A28 100%)",
              border: "1px solid rgba(200,169,107,0.25)",
              borderRadius: "2px",
              padding: "1.5rem",
              textDecoration: "none",
              color: "#F7F3EA",
              transition: "border-color 0.2s ease, transform 0.15s ease",
            }}
          >
            <div style={{ fontSize: "2.1rem", fontWeight: 700, fontFamily: "serif", color: "#C8A96B" }}>
              {card.value}
            </div>
            <div style={{ marginTop: "0.5rem", fontSize: "0.85rem", color: "#C9C4B7" }}>{card.label}</div>
          </Link>
        ))}

        <Link
          href="/admin/settings"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            background: "#F7F3EA",
            border: "1px solid rgba(28,28,28,0.15)",
            borderRadius: "2px",
            padding: "1.5rem",
            textDecoration: "none",
            color: "#1C1C1C",
          }}
        >
          <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#A9895A" }}>
            Configuration
          </div>
          <div style={{ marginTop: "0.5rem", fontSize: "1.05rem", fontWeight: 600 }}>Website Settings</div>
          <div style={{ marginTop: "0.25rem", fontSize: "0.8rem", color: "#59616A" }}>
            Organisation info, social links, TSELA URLs →
          </div>
        </Link>
      </div>
    </div>
  );
}