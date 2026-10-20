"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function createPartner(formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.from("partners").insert({
    name: formData.get("name"),
    website_url: formData.get("website_url"),
    description: formData.get("description"),
    category: formData.get("category"),
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
    sort_order: Number(formData.get("sort_order")) || 0,
  });
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/partners");
  return { success: true, message: "Partner added." };
}

export async function updatePartner(id: string, formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("partners")
    .update({
      name: formData.get("name"),
      website_url: formData.get("website_url"),
      description: formData.get("description"),
      category: formData.get("category"),
      featured: formData.get("featured") === "on",
      published: formData.get("published") === "on",
      sort_order: Number(formData.get("sort_order")) || 0,
    })
    .eq("id", id);
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/partners");
  return { success: true, message: "Partner updated." };
}

export async function deletePartner(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("partners").delete().eq("id", id);
  if (error) return { success: false };
  revalidatePath("/admin/partners");
  return { success: true };
}