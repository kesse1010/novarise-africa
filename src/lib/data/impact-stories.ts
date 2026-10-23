"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { uniqueSlug } from "@/lib/slug";

export async function createStory(formData: FormData) {
  const supabase = await createClient();
  const rawSlug = String(formData.get("slug") || "") || String(formData.get("title") || "");
  const slug = await uniqueSlug("impact_stories", rawSlug);

  const { error } = await supabase.from("impact_stories").insert({
    title: formData.get("title"),
    slug,
    description: formData.get("description"),
    content: formData.get("content"),
    category: formData.get("category"),
    published: formData.get("published") === "on",
  });
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/impact-stories");
  return { success: true, message: "Story added." };
}

export async function updateStory(id: string, formData: FormData) {
  const supabase = await createClient();
  const rawSlug = String(formData.get("slug") || "") || String(formData.get("title") || "");
  const slug = await uniqueSlug("impact_stories", rawSlug, id);

  const { error } = await supabase
    .from("impact_stories")
    .update({
      title: formData.get("title"),
      slug,
      description: formData.get("description"),
      content: formData.get("content"),
      category: formData.get("category"),
      published: formData.get("published") === "on",
    })
    .eq("id", id);
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/impact-stories");
  return { success: true, message: "Story updated." };
}

export async function deleteStory(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("impact_stories").delete().eq("id", id);
  if (error) return { success: false };
  revalidatePath("/admin/impact-stories");
  return { success: true };
}