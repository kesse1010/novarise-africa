"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function uniqueSlug(base: string, excludeId?: string) {
  const supabase = await createClient();
  const root = base || "programme";
  let candidate = root;
  let counter = 2;

  while (true) {
    const { data } = excludeId
      ? await supabase.from("programmes").select("id").eq("slug", candidate).neq("id", excludeId).limit(1)
      : await supabase.from("programmes").select("id").eq("slug", candidate).limit(1);

    if (!data || data.length === 0) return candidate;
    candidate = root + "-" + counter;
    counter++;
  }
}

export async function createProgramme(formData: FormData) {
  const supabase = await createClient();
  const rawSlug = String(formData.get("slug") || "") || String(formData.get("title") || "");
  const slug = await uniqueSlug(slugify(rawSlug));

  const { error } = await supabase.from("programmes").insert({
    title: formData.get("title"),
    slug,
    short_description: formData.get("short_description"),
    full_description: formData.get("full_description"),
    status: formData.get("status"),
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
    sort_order: Number(formData.get("sort_order")) || 0,
  });
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/programmes");
  return { success: true, message: "Programme created." };
}

export async function updateProgramme(id: string, formData: FormData) {
  const supabase = await createClient();
  const rawSlug = String(formData.get("slug") || "") || String(formData.get("title") || "");
  const slug = await uniqueSlug(slugify(rawSlug), id);

  const { error } = await supabase
    .from("programmes")
    .update({
      title: formData.get("title"),
      slug,
      short_description: formData.get("short_description"),
      full_description: formData.get("full_description"),
      status: formData.get("status"),
      featured: formData.get("featured") === "on",
      published: formData.get("published") === "on",
      sort_order: Number(formData.get("sort_order")) || 0,
    })
    .eq("id", id);
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/programmes");
  return { success: true, message: "Programme updated." };
}

export async function deleteProgramme(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("programmes").delete().eq("id", id);
  if (error) return { success: false };
  revalidatePath("/admin/programmes");
  return { success: true };
}