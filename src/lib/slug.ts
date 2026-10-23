import { createClient } from "@/lib/supabase/server";

export function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function uniqueSlug(table: string, base: string, excludeId?: string) {
  const supabase = await createClient();
  const root = slugify(base) || "item";
  let candidate = root;
  let counter = 2;

  while (true) {
    const { data } = excludeId
      ? await supabase.from(table).select("id").eq("slug", candidate).neq("id", excludeId).limit(1)
      : await supabase.from(table).select("id").eq("slug", candidate).limit(1);

    if (!data || data.length === 0) return candidate;
    candidate = root + "-" + counter;
    counter++;
  }
}