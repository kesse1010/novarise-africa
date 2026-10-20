"use client";

import { useState, useTransition } from "react";
import { createWinner, updateWinner, deleteWinner } from "@/lib/data/winners";

interface Winner {
  id: string;
  name: string;
  institution: string | null;
  programme: string | null;
  description: string | null;
  year: number;
  category_id: string | null;
  edition_id: string | null;
  tsela_categories: { name: string } | null;
  tsela_editions: { title: string } | null;
}

interface Category {
  id: string;
  name: string;
}

interface Edition {
  id: string;
  title: string;
  year: number;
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

export default function WinnersManager({
  winners,
  categories,
  editions,
}: {
  winners: Winner[];
  categories: Category[];
  editions: Edition[];
}) {
  const [editing, setEditing] = useState<Winner | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const result = editing
        ? await updateWinner(editing.id, formData)
        : await createWinner(formData);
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
      await deleteWinner(id);
    });
  };

  const startEdit = (winner: Winner) => {
    setEditing(winner);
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
          + Add Winner
        </button>
      )}

      {showForm && (
        <form
          action={handleSubmit}
          style={{ maxWidth: "560px", background: "#fff", border: "1px solid rgba(28,28,28,0.1)", padding: "1.5rem", marginBottom: "2rem" }}
        >
          <h3 style={{ fontWeight: 600, marginBottom: "1rem" }}>{editing ? "Edit Winner" : "New Winner"}</h3>

          <div style={fieldWrap}>
            <label style={labelStyle}>Name</label>
            <input name="name" required defaultValue={editing?.name ?? ""} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Institution</label>
            <input name="institution" defaultValue={editing?.institution ?? ""} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Programme / Course</label>
            <input name="programme" defaultValue={editing?.programme ?? ""} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Year</label>
            <input name="year" type="number" required defaultValue={editing?.year ?? new Date().getFullYear()} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Category</label>
            <select name="category_id" defaultValue={editing?.category_id ?? ""} style={inputStyle}>
              <option value="">— None —</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Edition</label>
            <select name="edition_id" defaultValue={editing?.edition_id ?? ""} style={inputStyle}>
              <option value="">— None —</option>
              {editions.map((e) => (
                <option key={e.id} value={e.id}>{e.title} ({e.year})</option>
              ))}
            </select>
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Description</label>
            <textarea name="description" rows={3} defaultValue={editing?.description ?? ""} style={inputStyle} />
          </div>

          <div style={{ display: "flex", gap: "0.75rem" }}>
            <button
              type="submit"
              disabled={isPending}
              style={{ padding: "0.7rem 1.4rem", background: "#C8A96B", color: "#1C1C1C", border: "none", fontWeight: 600, cursor: "pointer" }}
            >
              {isPending ? "Saving…" : editing ? "Save Changes" : "Add Winner"}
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
        {winners.length === 0 && <p style={{ color: "#59616A" }}>No winners yet.</p>}
        {winners.map((winner) => (
          <div
            key={winner.id}
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff", border: "1px solid rgba(28,28,28,0.1)", padding: "1rem" }}
          >
            <div>
              <span style={{ fontWeight: 600 }}>{winner.name}</span>
              <div style={{ fontSize: "0.8rem", color: "#59616A", marginTop: "0.2rem" }}>
                {winner.tsela_categories?.name ?? "No category"} · {winner.tsela_editions?.title ?? winner.year}
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button onClick={() => startEdit(winner)} style={{ padding: "0.5rem 0.9rem", border: "1px solid rgba(28,28,28,0.2)", background: "#fff", fontSize: "0.75rem", cursor: "pointer" }}>
                Edit
              </button>
              <button onClick={() => handleDelete(winner.id, winner.name)} style={{ padding: "0.5rem 0.9rem", border: "1px solid #fca5a5", background: "#fff", color: "#b91c1c", fontSize: "0.75rem", cursor: "pointer" }}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}