import { createClient } from "@/lib/supabase/server";
import ImpactStatsManager from "@/components/admin/ImpactStatsManager";

export default async function ImpactPage() {
  const supabase = await createClient();
  const { data: stats } = await supabase
    .from("impact_statistics")
    .select("*")
    .order("sort_order", { ascending: true });

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 600, marginBottom: "0.25rem" }}>Impact Statistics</h1>
      <p style={{ color: "#59616A", marginBottom: "2rem" }}>
        Numbers displayed in the homepage and Impact page counters (e.g. "1,200+ Students Recognised").
      </p>
      <ImpactStatsManager stats={stats ?? []} />
    </div>
  );
}