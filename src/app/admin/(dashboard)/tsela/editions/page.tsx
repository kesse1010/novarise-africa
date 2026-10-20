import { createClient } from "@/lib/supabase/server";
import EditionsManager from "@/components/admin/EditionsManager";

export default async function EditionsPage() {
  const supabase = await createClient();
  const { data: editions } = await supabase
    .from("tsela_editions")
    .select("*")
    .order("year", { ascending: false });

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 600, marginBottom: "0.25rem" }}>TSELA Editions</h1>
      <p style={{ color: "#59616A", marginBottom: "2rem" }}>
        Each year's awards edition — used to group winners together.
      </p>
      <EditionsManager editions={editions ?? []} />
    </div>
  );
}