import { createClient } from "@/lib/supabase/server";

export async function getPublishedNominees() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("nominee_profiles")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  return data ?? [];
}

export async function getNomineeBySlug(slug: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("nominee_profiles")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  return data;
}