"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

function cleanUrl(value: FormDataEntryValue | null) {
  const v = String(value ?? "").trim();
  if (!v) return "";
  if (/^(https?:\/\/|mailto:|tel:)/i.test(v)) return v;
  return "https://" + v.replace(/^\/+/, "");
}

export async function updateSiteSettings(id: string, formData: FormData) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("site_settings")
    .update({
      organisation_name: formData.get("organisation_name"),
      tagline: formData.get("tagline"),
      phone_primary: formData.get("phone_primary"),
      phone_secondary: formData.get("phone_secondary"),
      email: formData.get("email"),
      address: formData.get("address"),
      instagram_url: cleanUrl(formData.get("instagram_url")),
      x_url: cleanUrl(formData.get("x_url")),
      facebook_url: cleanUrl(formData.get("facebook_url")),
      linkedin_url: cleanUrl(formData.get("linkedin_url")),
      youtube_url: cleanUrl(formData.get("youtube_url")),
      nomination_url: cleanUrl(formData.get("nomination_url")),
      voting_url: cleanUrl(formData.get("voting_url")),
      voting_active: formData.get("voting_active") === "on",
      sponsorship_prospectus_url: cleanUrl(formData.get("sponsorship_prospectus_url")),
    })
    .eq("id", id);

  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/admin/settings");
  revalidatePath("/tsela");
  revalidatePath("/");
  return { success: true, message: "Settings saved successfully." };
}