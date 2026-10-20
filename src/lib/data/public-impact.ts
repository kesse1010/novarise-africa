import { createClient } from "@/lib/supabase/server";

export async function getPublishedImpactStats() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("impact_statistics")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true });
  return data ?? [];
}