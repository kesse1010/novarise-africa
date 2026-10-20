import { createClient } from "@/lib/supabase/server";
import WinnersManager from "@/components/admin/WinnersManager";

export default async function WinnersPage() {
  const supabase = await createClient();

  const [{ data: winners }, { data: categories }, { data: editions }] = await Promise.all([
    supabase
      .from("winners")
      .select("*, tsela_categories(name), tsela_editions(title)")
      .order("year", { ascending: false }),
    supabase.from("tsela_categories").select("id, name").order("name"),
    supabase.from("tsela_editions").select("id, title, year").order("year", { ascending: false }),
  ]);

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 600, marginBottom: "0.25rem" }}>TSELA Winners</h1>
      <p style={{ color: "#59616A", marginBottom: "2rem" }}>
        Winners linked to a category and an edition.
      </p>
      <WinnersManager
        winners={winners ?? []}
        categories={categories ?? []}
        editions={editions ?? []}
      />
    </div>
  );
}