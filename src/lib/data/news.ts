"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { uniqueSlug } from "@/lib/slug";

export async function createNewsArticle(formData: FormData) {
  const supabase = await createClient();
  const published = formData.get("published") === "on";
  const rawSlug = String(formData.get("slug") || "") || String(formData.get("title") || "");
  const slug = await uniqueSlug("news", rawSlug);

  const { error } = await supabase.from("news").insert({
    title: formData.get("title"),
    slug,
    excerpt: formData.get("excerpt"),
    content: formData.get("content"),
    category: formData.get("category"),
    author: formData.get("author"),
    published,
    published_at: published ? new Date().toISOString() : null,
  });
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/news");
  return { success: true, message: "Article created." };
}

export async function updateNewsArticle(id: string, formData: FormData) {
  const supabase = await createClient();
  const published = formData.get("published") === "on";
  const rawSlug = String(formData.get("slug") || "") || String(formData.get("title") || "");
  const slug = await uniqueSlug("news", rawSlug, id);

  const { error } = await supabase
    .from("news")
    .update({
      title: formData.get("title"),
      slug,
      excerpt: formData.get("excerpt"),
      content: formData.get("content"),
      category: formData.get("category"),
      author: formData.get("author"),
      published,
    })
    .eq("id", id);
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/news");
  return { success: true, message: "Article updated." };
}

export async function deleteNewsArticle(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("news").delete().eq("id", id);
  if (error) return { success: false };
  revalidatePath("/admin/news");
  return { success: true };
}