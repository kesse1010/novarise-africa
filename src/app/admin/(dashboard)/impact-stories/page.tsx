import { createClient } from "@/lib/supabase/server";
import ImpactStoriesManager from "@/components/admin/ImpactStoriesManager";

export default async function ImpactStoriesPage() {
  const supabase = await createClient();
  const { data: stories } = await supabase
    .from("impact_stories")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 600, marginBottom: "0.25rem" }}>Impact Stories</h1>
      <p style={{ color: "#59616A", marginBottom: "2rem" }}>
        Longer-form success stories and case studies shown on the Impact page.
      </p>
      <ImpactStoriesManager stories={stories ?? []} />
    </div>
  );
}