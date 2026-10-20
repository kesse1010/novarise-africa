"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function createEdition(formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.from("tsela_editions").insert({
    year: Number(formData.get("year")),
    title: formData.get("title"),
    description: formData.get("description"),
    event_date: formData.get("event_date") || null,
    location: formData.get("location"),
    status: formData.get("status"),
  });
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/tsela/editions");
  return { success: true, message: "Edition added." };
}

export async function updateEdition(id: string, formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("tsela_editions")
    .update({
      year: Number(formData.get("year")),
      title: formData.get("title"),
      description: formData.get("description"),
      event_date: formData.get("event_date") || null,
      location: formData.get("location"),
      status: formData.get("status"),
    })
    .eq("id", id);
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/tsela/editions");
  return { success: true, message: "Edition updated." };
}

export async function deleteEdition(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("tsela_editions").delete().eq("id", id);
  if (error) return { success: false };
  revalidatePath("/admin/tsela/editions");
  return { success: true };
}