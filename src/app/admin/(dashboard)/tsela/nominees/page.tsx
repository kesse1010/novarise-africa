import { createClient } from "@/lib/supabase/server";
import NomineesManager from "@/components/admin/NomineesManager";

export default async function NomineesPage() {
  const supabase = await createClient();
  const { data: nominees } = await supabase
    .from("nominee_profiles")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 600, marginBottom: "0.25rem" }}>TSELA Nominees</h1>
      <p style={{ color: "#59616A", marginBottom: "2rem" }}>
        Create and manage nominee profiles shown on the public TSELA Nominees page.
      </p>
      <NomineesManager nominees={nominees ?? []} />
    </div>
  );
}