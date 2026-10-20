"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function saveMediaRecord(data: {
  title: string;
  file_url: string;
  media_type: "photo" | "video" | "gallery" | "press";
  category: string;
}) {
  const supabase = await createClient();
  const { error } = await supabase.from("media").insert({
    title: data.title,
    file_url: data.file_url,
    media_type: data.media_type,
    category: data.category,
    published: true,
  });
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/media");
  return { success: true, message: "Media added." };
}

export async function deleteMediaRecord(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("media").delete().eq("id", id);
  if (error) return { success: false };
  revalidatePath("/admin/media");
  return { success: true };
}