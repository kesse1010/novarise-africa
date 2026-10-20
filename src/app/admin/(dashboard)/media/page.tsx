import { createClient } from "@/lib/supabase/server";
import MediaManager from "@/components/admin/MediaManager";

export default async function MediaPage() {
  const supabase = await createClient();
  const { data: mediaItems } = await supabase
    .from("media")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 600, marginBottom: "0.25rem" }}>Media Gallery</h1>
      <p style={{ color: "#59616A", marginBottom: "2rem" }}>
        Photos, videos, and press materials — stored in Supabase Storage.
      </p>
      <MediaManager mediaItems={mediaItems ?? []} />
    </div>
  );
}