"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function createCategory(formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.from("tsela_categories").insert({
    name: formData.get("name"),
    slug: formData.get("slug"),
    group: formData.get("group"),
    description: formData.get("description"),
    published: formData.get("published") === "on",
  });
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/tsela/categories");
  return { success: true, message: "Category added." };
}

export async function updateCategory(id: string, formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("tsela_categories")
    .update({
      name: formData.get("name"),
      slug: formData.get("slug"),
      group: formData.get("group"),
      description: formData.get("description"),
      published: formData.get("published") === "on",
    })
    .eq("id", id);
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/tsela/categories");
  return { success: true, message: "Category updated." };
}

export async function deleteCategory(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("tsela_categories").delete().eq("id", id);
  if (error) return { success: false };
  revalidatePath("/admin/tsela/categories");
  return { success: true };
}