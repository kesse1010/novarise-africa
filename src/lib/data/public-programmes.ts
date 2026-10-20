import { createClient } from "@/lib/supabase/server";

export async function getPublishedProgrammes() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("programmes")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true });
  return data ?? [];
}