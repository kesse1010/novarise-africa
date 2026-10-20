import { createClient } from "@/lib/supabase/server";

export async function getRecentNews(limit = 3) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("news")
    .select("*")
    .eq("published", true)
    .order("published_at", { ascending: false })
    .limit(limit);
  return data ?? [];
}