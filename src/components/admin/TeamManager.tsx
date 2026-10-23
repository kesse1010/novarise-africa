"use client";

import { useEffect, useState, useTransition } from "react";
import { createClient } from "@/lib/supabase/client";
import { createTeamMember, updateTeamMember, deleteTeamMember } from "@/lib/data/team";

interface TeamMember {
  id: string;
  name: string;
  slug: string;
  position: string | null;
  biography: string | null;
  professional_background: string | null;
  linkedin_url: string | null;
  photo_url: string | null;
  featured: boolean;
  published: boolean;
  sort_order: number;
}

const inputStyle = {
  width: "100%",
  padding: "0.6rem",
  border: "1px solid rgba(28,28,28,0.15)",
  background: "#fff",
  fontSize: "0.875rem",
};
const labelStyle = { display: "block", fontSize: "0.78rem", fontWeight: 600, marginBottom: "0.3rem" };
const fieldWrap = { marginBottom: "1rem" };

const URL_MARKER = "/storage/v1/object/public/team/";

function pathFromUrl(url: string | null) {
  if (!url) return null;
  const i = url.indexOf(URL_MARKER);
  if (i === -1) return null;
  return decodeURIComponent(url.slice(i + URL_MARKER.length).split("?")[0]);
}

async function resizeImage(file: File, maxSize = 800): Promise<Blob> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("decode"));
      el.src = objectUrl;
    });
    const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
    const width = Math.round(img.width * scale);
    const height = Math.round(img.height * scale);
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("canvas");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);
    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("blob"))), "image/jpeg", 0.85);
    });
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function Avatar({ url, name, size }: { url: string | null; name: string; size: number }) {
  if (url) {
    return <img src={url} alt={name} style={{ width: size, height: size, borderRadius: "50%", objectFit: "cover", objectPosition: "top", flexShrink: 0 }} />;
  }
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: "#1C1C1C", color: "#C8A96B", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, flexShrink: 0 }}>
      {(name.trim().charAt(0) || "?").toUpperCase()}
    </div>
  );
}

export default function TeamManager({ members }: { members: TeamMember[] }) {
  const [editing, setEditing] = useState<TeamMember | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const [photoBlob, setPhotoBlob] = useState<Blob | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [removePhoto, setRemovePhoto] = useState(false);
  const [photoError, setPhotoError] = useState("");

  useEffect(() => {
    return () => {
      if (photoPreview) URL.revokeObjectURL(photoPreview);
    };
  }, [photoPreview]);

  const resetPhotoState = () => {
    setPhotoBlob(null);
    setPhotoPreview(null);
    setRemovePhoto(false);
    setPhotoError("");
  };

  const closeForm = () => {
    setShowForm(false);
    setEditing(null);
    resetPhotoState();
  };

  const startEdit = (member: TeamMember) => {
    resetPhotoState();
    setEditing(member);
    setShowForm(true);
  };

  const startCreate = () => {
    resetPhotoState();
    setEditing(null);
    setShowForm(true);
  };

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setPhotoError("");

    if (!file.type.startsWith("image/")) {
      setPhotoError("Please choose an image file (JPG, PNG or WebP).");
      return;
    }
    if (file.size > 25 * 1024 * 1024) {
      setPhotoError("That file is too large. Please choose a photo under 25 MB.");
      return;
    }

    try {
      const blob = await resizeImage(file);
      setPhotoBlob(blob);
      setPhotoPreview(URL.createObjectURL(blob));
      setRemovePhoto(false);
    } catch {
      setPhotoError("We could not read that image. Please try a JPG or PNG photo.");
    }
  };

  const handleRemovePhoto = () => {
    setPhotoBlob(null);
    setPhotoPreview(null);
    setRemovePhoto(true);
    setPhotoError("");
  };

  const handleSubmit = (formData: FormData) => {
    setMessage("");
    setIsError(false);

    startTransition(async () => {
      const supabase = createClient();
      let finalUrl = removePhoto ? "" : editing?.photo_url ?? "";
      let uploadedPath: string | null = null;

      if (photoBlob) {
        const path = crypto.randomUUID() + ".jpg";
        const { error: uploadError } = await supabase.storage
          .from("team")
          .upload(path, photoBlob, { contentType: "image/jpeg", cacheControl: "31536000" });
        if (uploadError) {
          setIsError(true);
          setMessage("Photo upload failed: " + uploadError.message);
          return;
        }
        finalUrl = supabase.storage.from("team").getPublicUrl(path).data.publicUrl;
        uploadedPath = path;
      }

      formData.set("photo_url", finalUrl);

      const result = editing
        ? await updateTeamMember(editing.id, formData)
        : await createTeamMember(formData);

      setIsError(!result.success);
      setMessage(result.message ?? "");

      if (result.success) {
        const oldPath = pathFromUrl(editing?.photo_url ?? null);
        if (oldPath && (photoBlob || removePhoto)) {
          await supabase.storage.from("team").remove([oldPath]);
        }
        closeForm();
      } else if (uploadedPath) {
        await supabase.storage.from("team").remove([uploadedPath]);
      }
    });
  };

  const handleDelete = (member: TeamMember) => {
    if (!confirm(`Delete "${member.name}"? This can't be undone.`)) return;
    startTransition(async () => {
      const result = await deleteTeamMember(member.id);
      if (result.success) {
        const path = pathFromUrl(member.photo_url);
        if (path) {
          await createClient().storage.from("team").remove([path]);
        }
      }
    });
  };

  const shownPhoto = photoPreview ?? (removePhoto ? null : editing?.photo_url ?? null);

  return (
    <div>
      {!showForm && (
        <button
          onClick={startCreate}
          style={{ marginBottom: "1.5rem", padding: "0.7rem 1.4rem", background: "#1C1C1C", color: "#F7F3EA", border: "none", fontWeight: 600, fontSize: "0.85rem", cursor: "pointer" }}
        >
          + Add Team Member
        </button>
      )}

      {showForm && (
        <form
          action={handleSubmit}
          style={{ maxWidth: "560px", background: "#fff", border: "1px solid rgba(28,28,28,0.1)", padding: "1.5rem", marginBottom: "2rem" }}
        >
          <h3 style={{ fontWeight: 600, marginBottom: "1rem" }}>{editing ? "Edit Team Member" : "New Team Member"}</h3>

          <div style={fieldWrap}>
            <label style={labelStyle}>Profile Photo</label>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
              <Avatar url={shownPhoto} name={editing?.name ?? ""} size={80} />
              <div>
                <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleFile} style={{ fontSize: "0.8rem", maxWidth: "100%" }} />
                {shownPhoto && (
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    style={{ display: "block", marginTop: "0.5rem", padding: 0, background: "none", border: "none", color: "#b91c1c", fontSize: "0.75rem", cursor: "pointer", textDecoration: "underline" }}
                  >
                    Remove photo
                  </button>
                )}
              </div>
            </div>
            <p style={{ marginTop: "0.4rem", fontSize: "0.72rem", color: "#59616A" }}>
              Use a clear head-and-shoulders photo (JPG, PNG or WebP). Large photos are resized automatically. The photo is saved when you click Save.
            </p>
            {photoError && <p style={{ marginTop: "0.4rem", fontSize: "0.78rem", color: "#b91c1c" }}>{photoError}</p>}
          </div>

          <div style={fieldWrap}>
            <label style={labelStyle}>Name</label>
            <input name="name" required defaultValue={editing?.name ?? ""} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Slug (optional - leave blank to auto-generate from the name)</label>
            <input name="slug" defaultValue={editing?.slug ?? ""} style={inputStyle} placeholder="Leave blank to auto-generate" />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Position</label>
            <input name="position" defaultValue={editing?.position ?? ""} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Biography</label>
            <textarea name="biography" rows={4} defaultValue={editing?.biography ?? ""} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Professional Background</label>
            <textarea name="professional_background" rows={4} defaultValue={editing?.professional_background ?? ""} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>LinkedIn URL (optional)</label>
            <input name="linkedin_url" defaultValue={editing?.linkedin_url ?? ""} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Sort Order (lower shows first)</label>
            <input name="sort_order" type="number" defaultValue={editing?.sort_order ?? 0} style={inputStyle} />
          </div>
          <div style={{ ...fieldWrap, display: "flex", gap: "1.5rem" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.85rem" }}>
              <input type="checkbox" name="featured" defaultChecked={editing?.featured} /> Featured
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.85rem" }}>
              <input type="checkbox" name="published" defaultChecked={editing?.published} /> Published
            </label>
          </div>

          <div style={{ display: "flex", gap: "0.75rem" }}>
            <button
              type="submit"
              disabled={isPending}
              style={{ padding: "0.7rem 1.4rem", background: "#C8A96B", color: "#1C1C1C", border: "none", fontWeight: 600, cursor: "pointer" }}
            >
              {isPending ? "Saving…" : editing ? "Save Changes" : "Add Member"}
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

      {message && <p style={{ marginBottom: "1rem", color: isError ? "#b91c1c" : "#15803d" }}>{message}</p>}

      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        {members.length === 0 && <p style={{ color: "#59616A" }}>No team members yet.</p>}
        {members.map((member) => (
          <div
            key={member.id}
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", flexWrap: "wrap", background: "#fff", border: "1px solid rgba(28,28,28,0.1)", padding: "1rem" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
              <Avatar url={member.photo_url} name={member.name} size={44} />
              <div>
                <span style={{ fontWeight: 600 }}>{member.name}</span>
                <div style={{ fontSize: "0.8rem", color: "#59616A", marginTop: "0.2rem" }}>
                  {member.position} · {member.published ? "Published" : "Draft"}
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button onClick={() => startEdit(member)} style={{ padding: "0.5rem 0.9rem", border: "1px solid rgba(28,28,28,0.2)", background: "#fff", fontSize: "0.75rem", cursor: "pointer" }}>
                Edit
              </button>
              <button onClick={() => handleDelete(member)} style={{ padding: "0.5rem 0.9rem", border: "1px solid #fca5a5", background: "#fff", color: "#b91c1c", fontSize: "0.75rem", cursor: "pointer" }}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}