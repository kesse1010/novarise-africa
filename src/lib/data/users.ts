"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

async function requireSuperAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return false;
  const { data: profile } = await supabase
    .from("admin_profiles")
    .select("role")
    .eq("user_id", user.id)
    .single();
  return profile?.role === "super_admin";
}

export async function createAdminUser(formData: FormData) {
  if (!(await requireSuperAdmin())) {
    return { success: false, message: "Only Super Admins can add new users." };
  }

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const fullName = formData.get("full_name") as string;
  const role = formData.get("role") as string;

  const adminClient = createAdminClient();
  const { data: authData, error: authError } = await adminClient.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });

  if (authError || !authData.user) {
    return { success: false, message: authError?.message ?? "Failed to create user." };
  }

  const supabase = await createClient();
  const { error: profileError } = await supabase.from("admin_profiles").insert({
    user_id: authData.user.id,
    full_name: fullName,
    role,
  });

  if (profileError) {
    return { success: false, message: profileError.message };
  }

  revalidatePath("/admin/users");
  return { success: true, message: "Admin user created." };
}

export async function updateUserRole(profileId: string, role: string) {
  if (!(await requireSuperAdmin())) {
    return { success: false, message: "Only Super Admins can change roles." };
  }
  const supabase = await createClient();
  const { error } = await supabase.from("admin_profiles").update({ role }).eq("id", profileId);
  if (error) return { success: false, message: error.message };
  revalidatePath("/admin/users");
  return { success: true };
}

export async function deleteAdminUser(profileId: string, userId: string) {
  if (!(await requireSuperAdmin())) {
    return { success: false, message: "Only Super Admins can remove users." };
  }
  const supabase = await createClient();
  await supabase.from("admin_profiles").delete().eq("id", profileId);

  const adminClient = createAdminClient();
  await adminClient.auth.admin.deleteUser(userId);

  revalidatePath("/admin/users");
  return { success: true };
}