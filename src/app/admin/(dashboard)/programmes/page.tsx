import { createClient } from "@/lib/supabase/server";
import ProgrammesManager from "@/components/admin/ProgrammesManager";

export default async function ProgrammesPage() {
  const supabase = await createClient();
  const { data: programmes } = await supabase
    .from("programmes")
    .select("*")
    .order("sort_order", { ascending: true });

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 600, marginBottom: "0.25rem" }}>Programmes</h1>
      <p style={{ color: "#59616A", marginBottom: "2rem" }}>
        TSELA and every other NovaRise Africa programme or initiative.
      </p>
      <ProgrammesManager programmes={programmes ?? []} />
    </div>
  );
}