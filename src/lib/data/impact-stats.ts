"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function createStat(formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.from("impact_statistics").insert({
    title: formData.get("title"),
    value: Number(formData.get("value")),
    suffix: formData.get("suffix"),
    description: formData.get("description"),
    sort_order: Number(formData.get("sort_order")) || 0,
    published: formData.get("published") === "on",
  });
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/impact");
  return { success: true, message: "Statistic added." };
}

export async function updateStat(id: string, formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("impact_statistics")
    .update({
      title: formData.get("title"),
      value: Number(formData.get("value")),
      suffix: formData.get("suffix"),
      description: formData.get("description"),
      sort_order: Number(formData.get("sort_order")) || 0,
      published: formData.get("published") === "on",
    })
    .eq("id", id);
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/impact");
  return { success: true, message: "Statistic updated." };
}

export async function deleteStat(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("impact_statistics").delete().eq("id", id);
  if (error) return { success: false };
  revalidatePath("/admin/impact");
  return { success: true };
}