"use client";

import { useState, useTransition, type ChangeEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { createNominee, updateNominee, deleteNominee } from "@/lib/data/nominees";

interface Nominee {
  id: string;
  name: string;
  slug: string;
  edition_label: string;
  institution: string | null;
  category: string | null;
  photo_url: string | null;
  background: string | null;
  achievement: string | null;
  experience_skills: string | null;
  professional_interest: string | null;
  future_impact: string | null;
  published: boolean;
  sort_order: number;
}

const SECTIONS = [
  { name: "background", label: "1. Background" },
  { name: "achievement", label: "2. Achievement" },
  { name: "experience_skills", label: "3. Experience and Relevant Skills" },
  { name: "professional_interest", label: "4. Professional Interest" },
  { name: "future_impact", label: "5. Future Impact" },
] as const;

const inputStyle = {
  width: "100%",
  padding: "0.6rem",
  border: "1px solid rgba(28,28,28,0.15)",
  background: "#fff",
  fontSize: "0.875rem",
};
const labelStyle = { display: "block", fontSize: "0.78rem", fontWeight: 600, marginBottom: "0.3rem" };
const fieldWrap = { marginBottom: "1rem" };

export default function NomineesManager({ nominees }: { nominees: Nominee[] }) {
  const [editing, setEditing] = useState<Nominee | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [photoUrl, setPhotoUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  const closeForm = () => {
    setShowForm(false);
    setEditing(null);
    setPhotoUrl("");
  };

  const startCreate = () => {
    setEditing(null);
    setPhotoUrl("");
    setMessage("");
    setShowForm(true);
  };

  const startEdit = (nominee: Nominee) => {
    setEditing(nominee);
    setPhotoUrl(nominee.photo_url ?? "");
    setMessage("");
    setShowForm(true);
  };

  const handlePhoto = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setMessage("Please choose an image file (JPG, PNG or WebP).");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image is too large. Please keep it under 5 MB.");
      return;
    }

    setUploading(true);
    setMessage("");
    const supabase = createClient();
    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const path = `nominees/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

    const { error } = await supabase.storage.from("tsela").upload(path, file, {
      cacheControl: "3600",
      upsert: false,
    });
    if (error) {
      setMessage("Upload failed: " + error.message);
      setUploading(false);
      return;
    }
    const { data } = supabase.storage.from("tsela").getPublicUrl(path);
    setPhotoUrl(data.publicUrl);
    setUploading(false);
  };

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const result = editing ? await updateNominee(editing.id, formData) : await createNominee(formData);
      setMessage(result.message ?? "");
      if (result.success) closeForm();
    });
  };

  const handleDelete = (id: string, name: string) => {
    if (!confirm(`Delete the profile for "${name}"? This can't be undone.`)) return;
    startTransition(async () => {
      const result = await deleteNominee(id);
      setMessage(result.message ?? "");
    });
  };

  return (
    <div>
      {!showForm && (
        <button
          onClick={startCreate}
          style={{ marginBottom: "1.5rem", padding: "0.7rem 1.4rem", background: "#1C1C1C", color: "#F7F3EA", border: "none", fontWeight: 600, fontSize: "0.85rem", cursor: "pointer" }}
        >
          + Add Nominee
        </button>
      )}

      {showForm && (
        <form
          key={editing?.id ?? "new"}
          action={handleSubmit}
          style={{ maxWidth: "700px", background: "#fff", border: "1px solid rgba(28,28,28,0.1)", padding: "1.5rem", marginBottom: "2rem" }}
        >
          <h3 style={{ fontWeight: 600, marginBottom: "1rem" }}>
            {editing ? "Edit Nominee Profile" : "New Nominee Profile"}
          </h3>

          <div style={fieldWrap}>
            <label style={labelStyle}>Full Name</label>
            <input name="name" required defaultValue={editing?.name ?? ""} style={inputStyle} />
          </div>

          <div style={fieldWrap}>
            <label style={labelStyle}>Photo</label>
            {photoUrl && (
              <img
                src={photoUrl}
                alt="Nominee preview"
                style={{ width: "120px", height: "150px", objectFit: "cover", objectPosition: "top", marginBottom: "0.5rem", border: "1px solid rgba(28,28,28,0.1)" }}
              />
            )}
            <input type="file" accept="image/*" onChange={handlePhoto} disabled={uploading} style={{ fontSize: "0.8rem" }} />
            <input type="hidden" name="photo_url" value={photoUrl} />
            <div style={{ fontSize: "0.75rem", color: "#59616A", marginTop: "0.3rem" }}>
              {uploading ? "Uploading..." : "Portrait photo works best (JPG, PNG or WebP, up to 5 MB)."}
            </div>
          </div>

          <div style={fieldWrap}>
            <label style={labelStyle}>Institution / Organisation</label>
            <input name="institution" defaultValue={editing?.institution ?? ""} style={inputStyle} />
          </div>

          <div style={fieldWrap}>
            <label style={labelStyle}>Nomination Category (optional)</label>
            <input name="category" defaultValue={editing?.category ?? ""} style={inputStyle} />
          </div>

          <div style={fieldWrap}>
            <label style={labelStyle}>Edition (shown in the page heading)</label>
            <input name="edition_label" defaultValue={editing?.edition_label ?? "2026/2027"} style={inputStyle} />
          </div>

          {SECTIONS.map((section) => (
            <div key={section.name} style={fieldWrap}>
              <label style={labelStyle}>{section.label}</label>
              <textarea
                name={section.name}
                rows={5}
                defaultValue={editing?.[section.name] ?? ""}
                style={{ ...inputStyle, resize: "vertical" }}
              />
            </div>
          ))}

          <div style={fieldWrap}>
            <label style={labelStyle}>Slug (optional, leave blank to auto-generate from the name)</label>
            <input name="slug" defaultValue={editing?.slug ?? ""} style={inputStyle} placeholder="Leave blank to auto-generate" />
          </div>

          <div style={fieldWrap}>
            <label style={labelStyle}>Display Order (lower numbers appear first)</label>
            <input type="number" name="sort_order" defaultValue={editing?.sort_order ?? 0} style={inputStyle} />
          </div>

          <div style={fieldWrap}>
            <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.85rem" }}>
              <input type="checkbox" name="published" defaultChecked={editing?.published} /> Published (visible on the website)
            </label>
          </div>

          <div style={{ display: "flex", gap: "0.75rem" }}>
            <button
              type="submit"
              disabled={isPending || uploading}
              style={{ padding: "0.7rem 1.4rem", background: "#C8A96B", color: "#1C1C1C", border: "none", fontWeight: 600, cursor: "pointer" }}
            >
              {isPending ? "Saving..." : editing ? "Save Changes" : "Create Profile"}
            </button>
            <button
              type="button"
              onClick={closeForm}
              style={{ padding: "0.7rem 1.4rem", background: "transparent", border: "1px solid rgba(28,28,28,0.2)", cursor: "pointer" }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {message && <p style={{ marginBottom: "1rem", color: "#15803d" }}>{message}</p>}

      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        {nominees.length === 0 && <p style={{ color: "#59616A" }}>No nominee profiles yet.</p>}
        {nominees.map((nominee) => (
          <div
            key={nominee.id}
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", background: "#fff", border: "1px solid rgba(28,28,28,0.1)", padding: "1rem" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.9rem" }}>
              {nominee.photo_url ? (
                <img src={nominee.photo_url} alt="" style={{ width: "44px", height: "56px", objectFit: "cover", objectPosition: "top" }} />
              ) : (
                <div style={{ width: "44px", height: "56px", background: "#EFE9DA" }} />
              )}
              <div>
                <span style={{ fontWeight: 600 }}>{nominee.name}</span>
                <div style={{ fontSize: "0.8rem", color: "#59616A", marginTop: "0.2rem" }}>
                  {nominee.edition_label}
                  {nominee.institution ? " \u00B7 " + nominee.institution : ""}
                  {" \u00B7 "}
                  {nominee.published ? "Published" : "Draft"}
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button onClick={() => startEdit(nominee)} style={{ padding: "0.5rem 0.9rem", border: "1px solid rgba(28,28,28,0.2)", background: "#fff", fontSize: "0.75rem", cursor: "pointer" }}>
                Edit
              </button>
              <button onClick={() => handleDelete(nominee.id, nominee.name)} style={{ padding: "0.5rem 0.9rem", border: "1px solid #fca5a5", background: "#fff", color: "#b91c1c", fontSize: "0.75rem", cursor: "pointer" }}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}