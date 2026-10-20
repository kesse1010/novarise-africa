"use client";

import { useState, useTransition } from "react";
import { createClient } from "@/lib/supabase/client";
import { saveMediaRecord, deleteMediaRecord } from "@/lib/data/media";

interface MediaItem {
  id: string;
  title: string | null;
  file_url: string;
  media_type: string;
  category: string | null;
}

export default function MediaManager({ mediaItems }: { mediaItems: MediaItem[] }) {
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleUpload = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fileInput = form.elements.namedItem("file") as HTMLInputElement;
    const titleInput = form.elements.namedItem("title") as HTMLInputElement;
    const categoryInput = form.elements.namedItem("category") as HTMLInputElement;
    const file = fileInput.files?.[0];

    if (!file) {
      setMessage("Please choose a file first.");
      return;
    }

    setUploading(true);
    setMessage("");

    const supabase = createClient();
    const filePath = `${Date.now()}-${file.name}`;

    const { error: uploadError } = await supabase.storage.from("gallery").upload(filePath, file);

    if (uploadError) {
      setUploading(false);
      setMessage(`Upload failed: ${uploadError.message}`);
      return;
    }

    const { data: publicUrlData } = supabase.storage.from("gallery").getPublicUrl(filePath);

    startTransition(async () => {
      const result = await saveMediaRecord({
        title: titleInput.value || file.name,
        file_url: publicUrlData.publicUrl,
        media_type: file.type.startsWith("video") ? "video" : "photo",
        category: categoryInput.value,
      });
      setUploading(false);
      setMessage(result.message ?? "");
      if (result.success) form.reset();
    });
  };

  const handleDelete = (id: string, title: string | null) => {
    if (!confirm(`Delete "${title ?? "this item"}"? This can't be undone.`)) return;
    startTransition(async () => {
      await deleteMediaRecord(id);
    });
  };

  return (
    <div>
      <form
        onSubmit={handleUpload}
        style={{ maxWidth: "480px", background: "#fff", border: "1px solid rgba(28,28,28,0.1)", padding: "1.5rem", marginBottom: "2rem" }}
      >
        <h3 style={{ fontWeight: 600, marginBottom: "1rem" }}>Upload New Media</h3>

        <div style={{ marginBottom: "1rem" }}>
          <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, marginBottom: "0.3rem" }}>Title</label>
          <input name="title" style={{ width: "100%", padding: "0.6rem", border: "1px solid rgba(28,28,28,0.15)", fontSize: "0.875rem" }} />
        </div>
        <div style={{ marginBottom: "1rem" }}>
          <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, marginBottom: "0.3rem" }}>Category</label>
          <input name="category" placeholder="e.g. TSELA 2026, Press Kit" style={{ width: "100%", padding: "0.6rem", border: "1px solid rgba(28,28,28,0.15)", fontSize: "0.875rem" }} />
        </div>
        <div style={{ marginBottom: "1rem" }}>
          <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, marginBottom: "0.3rem" }}>File</label>
          <input name="file" type="file" accept="image/*,video/*" required style={{ width: "100%" }} />
        </div>

        {message && <p style={{ marginBottom: "1rem", fontSize: "0.85rem", color: message.startsWith("Upload failed") ? "#b91c1c" : "#15803d" }}>{message}</p>}

        <button
          type="submit"
          disabled={uploading || isPending}
          style={{ padding: "0.7rem 1.4rem", background: "#C8A96B", color: "#1C1C1C", border: "none", fontWeight: 600, cursor: "pointer" }}
        >
          {uploading ? "Uploading…" : "Upload"}
        </button>
      </form>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "1rem" }}>
        {mediaItems.length === 0 && <p style={{ color: "#59616A" }}>No media uploaded yet.</p>}
        {mediaItems.map((item) => (
          <div key={item.id} style={{ background: "#fff", border: "1px solid rgba(28,28,28,0.1)", padding: "0.75rem" }}>
            {item.media_type === "photo" ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.file_url} alt={item.title ?? ""} style={{ width: "100%", height: "120px", objectFit: "cover", marginBottom: "0.5rem" }} />
            ) : (
              <div style={{ width: "100%", height: "120px", background: "#1C1C1C", color: "#F7F3EA", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "0.5rem", fontSize: "0.75rem" }}>
                VIDEO
              </div>
            )}
            <p style={{ fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.4rem" }}>{item.title}</p>
            <button
              onClick={() => handleDelete(item.id, item.title)}
              style={{ width: "100%", padding: "0.4rem", border: "1px solid #fca5a5", background: "#fff", color: "#b91c1c", fontSize: "0.7rem", cursor: "pointer" }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}