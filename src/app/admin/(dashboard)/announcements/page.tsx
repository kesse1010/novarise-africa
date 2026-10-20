import { createClient } from "@/lib/supabase/server";
import AnnouncementsManager from "@/components/admin/AnnouncementsManager";

export default async function AnnouncementsPage() {
  const supabase = await createClient();
  const { data: announcements } = await supabase
    .from("announcements")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 600, marginBottom: "0.25rem" }}>Announcements</h1>
      <p style={{ color: "#59616A", marginBottom: "2rem" }}>
        Site-wide banner announcements, optionally scheduled with start/end dates.
      </p>
      <AnnouncementsManager announcements={announcements ?? []} />
    </div>
  );
}