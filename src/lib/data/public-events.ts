import { createClient } from "@/lib/supabase/server";

export async function getUpcomingEvents(limit = 3) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("events")
    .select("*")
    .eq("published", true)
    .gte("event_date", new Date().toISOString().slice(0, 10))
    .order("event_date", { ascending: true })
    .limit(limit);
  return data ?? [];
}