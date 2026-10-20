"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function createWinner(formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.from("winners").insert({
    name: formData.get("name"),
    institution: formData.get("institution"),
    programme: formData.get("programme"),
    description: formData.get("description"),
    year: Number(formData.get("year")),
    category_id: formData.get("category_id") || null,
    edition_id: formData.get("edition_id") || null,
  });
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/tsela/winners");
  return { success: true, message: "Winner added." };
}

export async function updateWinner(id: string, formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("winners")
    .update({
      name: formData.get("name"),
      institution: formData.get("institution"),
      programme: formData.get("programme"),
      description: formData.get("description"),
      year: Number(formData.get("year")),
      category_id: formData.get("category_id") || null,
      edition_id: formData.get("edition_id") || null,
    })
    .eq("id", id);
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/tsela/winners");
  return { success: true, message: "Winner updated." };
}

export async function deleteWinner(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("winners").delete().eq("id", id);
  if (error) return { success: false };
  revalidatePath("/admin/tsela/winners");
  return { success: true };
}