import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import UsersManager from "@/components/admin/UsersManager";

export default async function UsersPage() {
  const supabase = await createClient();
  const { data: profiles } = await supabase.from("admin_profiles").select("*");

  const adminClient = createAdminClient();
  const { data: authData } = await adminClient.auth.admin.listUsers();

  const users = (profiles ?? []).map((profile) => {
    const authUser = authData?.users.find((u) => u.id === profile.user_id);
    return { ...profile, email: authUser?.email ?? "Unknown" };
  });

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 600, marginBottom: "0.25rem" }}>Users / Admins</h1>
      <p style={{ color: "#59616A", marginBottom: "2rem" }}>
        Super Admin, Admin, and Editor accounts with dashboard access.
      </p>
      <UsersManager users={users} />
    </div>
  );
}