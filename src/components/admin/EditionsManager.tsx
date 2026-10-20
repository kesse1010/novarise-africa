"use client";

import { useState, useTransition } from "react";
import { createEdition, updateEdition, deleteEdition } from "@/lib/data/tsela-editions";

interface Edition {
  id: string;
  year: number;
  title: string;
  description: string | null;
  event_date: string | null;
  location: string | null;
  status: string;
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

export default function EditionsManager({ editions }: { editions: Edition[] }) {
  const [editing, setEditing] = useState<Edition | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const result = editing
        ? await updateEdition(editing.id, formData)
        : await createEdition(formData);
      setMessage(result.message ?? "");
      if (result.success) {
        setShowForm(false);
        setEditing(null);
      }
    });
  };

  const handleDelete = (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This can't be undone.`)) return;
    startTransition(async () => {
      await deleteEdition(id);
    });
  };

  const startEdit = (edition: Edition) => {
    setEditing(edition);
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
          + Add Edition
        </button>
      )}

      {showForm && (
        <form
          action={handleSubmit}
          style={{ maxWidth: "560px", background: "#fff", border: "1px solid rgba(28,28,28,0.1)", padding: "1.5rem", marginBottom: "2rem" }}
        >
          <h3 style={{ fontWeight: 600, marginBottom: "1rem" }}>{editing ? "Edit Edition" : "New Edition"}</h3>

          <div style={fieldWrap}>
            <label style={labelStyle}>Year</label>
            <input name="year" type="number" required defaultValue={editing?.year ?? new Date().getFullYear()} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Title</label>
            <input name="title" required defaultValue={editing?.title ?? ""} style={inputStyle} placeholder="e.g. TSELA 2027" />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Description</label>
            <textarea name="description" rows={2} defaultValue={editing?.description ?? ""} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Event Date</label>
            <input type="date" name="event_date" defaultValue={editing?.event_date ?? ""} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Location</label>
            <input name="location" defaultValue={editing?.location ?? ""} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Status</label>
            <select name="status" defaultValue={editing?.status ?? "upcoming"} style={inputStyle}>
              <option value="upcoming">Upcoming</option>
              <option value="active">Active</option>
              <option value="past">Past</option>
            </select>
          </div>

          <div style={{ display: "flex", gap: "0.75rem" }}>
            <button
              type="submit"
              disabled={isPending}
              style={{ padding: "0.7rem 1.4rem", background: "#C8A96B", color: "#1C1C1C", border: "none", fontWeight: 600, cursor: "pointer" }}
            >
              {isPending ? "Saving…" : editing ? "Save Changes" : "Add Edition"}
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
        {editions.length === 0 && <p style={{ color: "#59616A" }}>No editions yet.</p>}
        {editions.map((edition) => (
          <div
            key={edition.id}
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff", border: "1px solid rgba(28,28,28,0.1)", padding: "1rem" }}
          >
            <div>
              <span style={{ fontWeight: 600 }}>{edition.title}</span>
              <div style={{ fontSize: "0.8rem", color: "#59616A", marginTop: "0.2rem" }}>
                {edition.year} · {edition.status} {edition.location && `· ${edition.location}`}
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button onClick={() => startEdit(edition)} style={{ padding: "0.5rem 0.9rem", border: "1px solid rgba(28,28,28,0.2)", background: "#fff", fontSize: "0.75rem", cursor: "pointer" }}>
                Edit
              </button>
              <button onClick={() => handleDelete(edition.id, edition.title)} style={{ padding: "0.5rem 0.9rem", border: "1px solid #fca5a5", background: "#fff", color: "#b91c1c", fontSize: "0.75rem", cursor: "pointer" }}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}