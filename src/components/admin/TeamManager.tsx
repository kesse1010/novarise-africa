"use client";

import { useState, useTransition } from "react";
import { createTeamMember, updateTeamMember, deleteTeamMember } from "@/lib/data/team";

interface TeamMember {
  id: string;
  name: string;
  slug: string;
  position: string | null;
  biography: string | null;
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

export default function TeamManager({ members }: { members: TeamMember[] }) {
  const [editing, setEditing] = useState<TeamMember | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const result = editing
        ? await updateTeamMember(editing.id, formData)
        : await createTeamMember(formData);
      setMessage(result.message ?? "");
      if (result.success) {
        setShowForm(false);
        setEditing(null);
      }
    });
  };

  const handleDelete = (id: string, name: string) => {
    if (!confirm(`Delete "${name}"? This can't be undone.`)) return;
    startTransition(async () => {
      await deleteTeamMember(id);
    });
  };

  const startEdit = (member: TeamMember) => {
    setEditing(member);
    setShowForm(true);
  };

  const startCreate = () => {
    setEditing(null);
    setShowForm(true);
  };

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
            <label style={labelStyle}>Name</label>
            <input name="name" required defaultValue={editing?.name ?? ""} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Slug</label>
            <input name="slug" required defaultValue={editing?.slug ?? ""} style={inputStyle} />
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
            <label style={labelStyle}>Sort Order</label>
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
              onClick={() => { setShowForm(false); setEditing(null); }}
              style={{ padding: "0.7rem 1.4rem", background: "transparent", border: "1px solid rgba(28,28,28,0.2)", cursor: "pointer" }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {message && <p style={{ marginBottom: "1rem", color: "#15803d" }}>{message}</p>}

      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        {members.length === 0 && <p style={{ color: "#59616A" }}>No team members yet.</p>}
        {members.map((member) => (
          <div
            key={member.id}
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff", border: "1px solid rgba(28,28,28,0.1)", padding: "1rem" }}
          >
            <div>
              <span style={{ fontWeight: 600 }}>{member.name}</span>
              <div style={{ fontSize: "0.8rem", color: "#59616A", marginTop: "0.2rem" }}>
                {member.position} · {member.published ? "Published" : "Draft"}
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button onClick={() => startEdit(member)} style={{ padding: "0.5rem 0.9rem", border: "1px solid rgba(28,28,28,0.2)", background: "#fff", fontSize: "0.75rem", cursor: "pointer" }}>
                Edit
              </button>
              <button onClick={() => handleDelete(member.id, member.name)} style={{ padding: "0.5rem 0.9rem", border: "1px solid #fca5a5", background: "#fff", color: "#b91c1c", fontSize: "0.75rem", cursor: "pointer" }}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}