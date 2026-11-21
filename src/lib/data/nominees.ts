"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { uniqueSlug } from "@/lib/slug";

function field(formData: FormData, key: string) {
  const value = String(formData.get(key) ?? "").trim();
  return value === "" ? null : value;
}

function buildPayload(formData: FormData) {
  return {
    name: String(formData.get("name") ?? "").trim(),
    edition_label: field(formData, "edition_label") ?? "2026/2027",
    institution: field(formData, "institution"),
    category: field(formData, "category"),
    photo_url: field(formData, "photo_url"),
    background: field(formData, "background"),
    achievement: field(formData, "achievement"),
    experience_skills: field(formData, "experience_skills"),
    professional_interest: field(formData, "professional_interest"),
    future_impact: field(formData, "future_impact"),
    published: formData.get("published") === "on",
    sort_order: parseInt(String(formData.get("sort_order") ?? "0"), 10) || 0,
  };
}

function refresh() {
  revalidatePath("/admin/tsela/nominees");
  revalidatePath("/tsela/nominees");
  revalidatePath("/tsela/nominees/[slug]", "page");
}

export async function createNominee(formData: FormData) {
  const payload = buildPayload(formData);
  if (!payload.name) return { success: false, message: "Name is required." };

  const supabase = await createClient();
  const slug = await uniqueSlug("nominee_profiles", field(formData, "slug") ?? payload.name);

  const { error } = await supabase.from("nominee_profiles").insert({ ...payload, slug });
  if (error) return { success: false, message: error.message };
  refresh();
  return { success: true, message: "Nominee profile created." };
}

export async function updateNominee(id: string, formData: FormData) {
  const payload = buildPayload(formData);
  if (!payload.name) return { success: false, message: "Name is required." };

  const supabase = await createClient();
  const slug = await uniqueSlug("nominee_profiles", field(formData, "slug") ?? payload.name, id);

  const { error } = await supabase.from("nominee_profiles").update({ ...payload, slug }).eq("id", id);
  if (error) return { success: false, message: error.message };
  refresh();
  return { success: true, message: "Nominee profile updated." };
}

export async function deleteNominee(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("nominee_profiles").delete().eq("id", id);
  if (error) return { success: false, message: error.message };
  refresh();
  return { success: true, message: "Nominee profile deleted." };
}