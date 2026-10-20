"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function createAnnouncement(formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.from("announcements").insert({
    title: formData.get("title"),
    message: formData.get("message"),
    link: formData.get("link") || null,
    active: formData.get("active") === "on",
    start_date: formData.get("start_date") || null,
    end_date: formData.get("end_date") || null,
  });
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/announcements");
  return { success: true, message: "Announcement created." };
}

export async function updateAnnouncement(id: string, formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("announcements")
    .update({
      title: formData.get("title"),
      message: formData.get("message"),
      link: formData.get("link") || null,
      active: formData.get("active") === "on",
      start_date: formData.get("start_date") || null,
      end_date: formData.get("end_date") || null,
    })
    .eq("id", id);
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/announcements");
  return { success: true, message: "Announcement updated." };
}

export async function deleteAnnouncement(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("announcements").delete().eq("id", id);
  if (error) return { success: false };
  revalidatePath("/admin/announcements");
  return { success: true };
}