import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

const STATIC_PAGES = ["", "/about", "/programmes", "/tsela", "/impact", "/partners", "/media", "/events", "/team", "/contact"];

type Row = { slug: string | null; updated_at: string | null };

async function publishedRows(table: string): Promise<Row[]> {
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return [];
    const supabase = createClient(url, key);
    const { data } = await supabase.from(table).select("slug, updated_at").eq("published", true);
    return (data ?? []) as Row[];
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [programmes, news, events, team, stories] = await Promise.all([
    publishedRows("programmes"),
    publishedRows("news"),
    publishedRows("events"),
    publishedRows("team_members"),
    publishedRows("impact_stories"),
  ]);

  const entries: MetadataRoute.Sitemap = STATIC_PAGES.map((path) => ({
    url: SITE_URL + path,
    changeFrequency: (path === "" ? "weekly" : "monthly") as "weekly" | "monthly",
    priority: path === "" ? 1 : 0.7,
  }));

  const add = (base: string, rows: Row[]) => {
    rows.forEach((r) => {
      if (!r.slug) return;
      entries.push({
        url: SITE_URL + base + "/" + encodeURIComponent(r.slug),
        lastModified: r.updated_at ? new Date(r.updated_at) : undefined,
        changeFrequency: "monthly",
        priority: 0.6,
      });
    });
  };

  add("/programmes", programmes);
  add("/media", news);
  add("/events", events);
  add("/team", team);
  add("/impact", stories);

  return entries;
}