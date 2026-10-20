"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function createTeamMember(formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.from("team_members").insert({
    name: formData.get("name"),
    slug: formData.get("slug"),
    position: formData.get("position"),
    biography: formData.get("biography"),
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
    sort_order: Number(formData.get("sort_order")) || 0,
  });
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/team");
  return { success: true, message: "Team member added." };
}

export async function updateTeamMember(id: string, formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("team_members")
    .update({
      name: formData.get("name"),
      slug: formData.get("slug"),
      position: formData.get("position"),
      biography: formData.get("biography"),
      featured: formData.get("featured") === "on",
      published: formData.get("published") === "on",
      sort_order: Number(formData.get("sort_order")) || 0,
    })
    .eq("id", id);
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/team");
  return { success: true, message: "Team member updated." };
}

export async function deleteTeamMember(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("team_members").delete().eq("id", id);
  if (error) return { success: false };
  revalidatePath("/admin/team");
  return { success: true };
}