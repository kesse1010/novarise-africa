import { createClient } from "@/lib/supabase/server";
import CategoriesManager from "@/components/admin/CategoriesManager";

export default async function CategoriesPage() {
  const supabase = await createClient();
  const { data: categories } = await supabase
    .from("tsela_categories")
    .select("*")
    .order("group", { ascending: true });

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 600, marginBottom: "0.25rem" }}>TSELA Categories</h1>
      <p style={{ color: "#59616A", marginBottom: "2rem" }}>
        Roughly 50 award categories, grouped by discipline.
      </p>
      <CategoriesManager categories={categories ?? []} />
    </div>
  );
}