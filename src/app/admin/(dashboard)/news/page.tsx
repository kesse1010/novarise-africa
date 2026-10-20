import { createClient } from "@/lib/supabase/server";
import NewsManager from "@/components/admin/NewsManager";

export default async function NewsPage() {
  const supabase = await createClient();
  const { data: articles } = await supabase
    .from("news")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 600, marginBottom: "0.25rem" }}>News</h1>
      <p style={{ color: "#59616A", marginBottom: "2rem" }}>
        News, press releases, announcements, interviews, and success stories.
      </p>
      <NewsManager articles={articles ?? []} />
    </div>
  );
}