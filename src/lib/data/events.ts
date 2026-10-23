"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { uniqueSlug } from "@/lib/slug";

export async function createEvent(formData: FormData) {
  const supabase = await createClient();
  const rawSlug = String(formData.get("slug") || "") || String(formData.get("title") || "");
  const slug = await uniqueSlug("events", rawSlug);

  const { error } = await supabase.from("events").insert({
    title: formData.get("title"),
    slug,
    description: formData.get("description"),
    location: formData.get("location"),
    category: formData.get("category"),
    event_date: formData.get("event_date"),
    published: formData.get("published") === "on",
  });
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/events");
  return { success: true, message: "Event created." };
}

export async function updateEvent(id: string, formData: FormData) {
  const supabase = await createClient();
  const rawSlug = String(formData.get("slug") || "") || String(formData.get("title") || "");
  const slug = await uniqueSlug("events", rawSlug, id);

  const { error } = await supabase
    .from("events")
    .update({
      title: formData.get("title"),
      slug,
      description: formData.get("description"),
      location: formData.get("location"),
      category: formData.get("category"),
      event_date: formData.get("event_date"),
      published: formData.get("published") === "on",
    })
    .eq("id", id);
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/events");
  return { success: true, message: "Event updated." };
}

export async function deleteEvent(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("events").delete().eq("id", id);
  if (error) return { success: false };
  revalidatePath("/admin/events");
  return { success: true };
}