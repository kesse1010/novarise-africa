"use client";

import { useState, useTransition } from "react";
import { createPartner, updatePartner, deletePartner } from "@/lib/data/partners";

interface Partner {
  id: string;
  name: string;
  website_url: string | null;
  description: string | null;
  category: string | null;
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

export default function PartnersManager({ partners }: { partners: Partner[] }) {
  const [editing, setEditing] = useState<Partner | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const result = editing
        ? await updatePartner(editing.id, formData)
        : await createPartner(formData);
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
      await deletePartner(id);
    });
  };

  const startEdit = (partner: Partner) => {
    setEditing(partner);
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
          + Add Partner
        </button>
      )}

      {showForm && (
        <form
          action={handleSubmit}
          style={{ maxWidth: "560px", background: "#fff", border: "1px solid rgba(28,28,28,0.1)", padding: "1.5rem", marginBottom: "2rem" }}
        >
          <h3 style={{ fontWeight: 600, marginBottom: "1rem" }}>{editing ? "Edit Partner" : "New Partner"}</h3>

          <div style={fieldWrap}>
            <label style={labelStyle}>Name</label>
            <input name="name" required defaultValue={editing?.name ?? ""} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Website URL</label>
            <input name="website_url" defaultValue={editing?.website_url ?? ""} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Category</label>
            <input name="category" defaultValue={editing?.category ?? ""} style={inputStyle} placeholder="e.g. Corporate, NGO, University" />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Description</label>
            <textarea name="description" rows={3} defaultValue={editing?.description ?? ""} style={inputStyle} />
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
              {isPending ? "Saving…" : editing ? "Save Changes" : "Add Partner"}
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
        {partners.length === 0 && <p style={{ color: "#59616A" }}>No partners yet.</p>}
        {partners.map((partner) => (
          <div
            key={partner.id}
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff", border: "1px solid rgba(28,28,28,0.1)", padding: "1rem" }}
          >
            <div>
              <span style={{ fontWeight: 600 }}>{partner.name}</span>
              <div style={{ fontSize: "0.8rem", color: "#59616A", marginTop: "0.2rem" }}>
                {partner.category} · {partner.published ? "Published" : "Draft"}
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button onClick={() => startEdit(partner)} style={{ padding: "0.5rem 0.9rem", border: "1px solid rgba(28,28,28,0.2)", background: "#fff", fontSize: "0.75rem", cursor: "pointer" }}>
                Edit
              </button>
              <button onClick={() => handleDelete(partner.id, partner.name)} style={{ padding: "0.5rem 0.9rem", border: "1px solid #fca5a5", background: "#fff", color: "#b91c1c", fontSize: "0.75rem", cursor: "pointer" }}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}