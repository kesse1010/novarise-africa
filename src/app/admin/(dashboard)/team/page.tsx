import { createClient } from "@/lib/supabase/server";
import TeamManager from "@/components/admin/TeamManager";

export default async function TeamPage() {
  const supabase = await createClient();
  const { data: members } = await supabase
    .from("team_members")
    .select("*")
    .order("sort_order", { ascending: true });

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 600, marginBottom: "0.25rem" }}>Team</h1>
      <p style={{ color: "#59616A", marginBottom: "2rem" }}>
        Leadership and staff profiles shown on the About and Team pages.
      </p>
      <TeamManager members={members ?? []} />
    </div>
  );
}