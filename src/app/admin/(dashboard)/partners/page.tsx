import { createClient } from "@/lib/supabase/server";
import PartnersManager from "@/components/admin/PartnersManager";

export default async function PartnersPage() {
  const supabase = await createClient();
  const { data: partners } = await supabase
    .from("partners")
    .select("*")
    .order("sort_order", { ascending: true });

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 600, marginBottom: "0.25rem" }}>Partners</h1>
      <p style={{ color: "#59616A", marginBottom: "2rem" }}>
        Corporate, institutional, and NGO partners shown on the Partners page and homepage.
      </p>
      <PartnersManager partners={partners ?? []} />
    </div>
  );
}