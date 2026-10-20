"use client";

import { useState, useTransition } from "react";
import { createCategory, updateCategory, deleteCategory } from "@/lib/data/tsela-categories";

interface Category {
  id: string;
  name: string;
  slug: string;
  group: string;
  description: string | null;
  published: boolean;
}

const GROUPS = [
  "Academic Excellence", "Leadership & Governance", "Health", "Business & Entrepreneurship",
  "Innovation & Technology", "Sports", "Music & Entertainment", "Media & Digital",
  "Creative Arts", "Service & Community Impact", "Special Recognition",
];

const inputStyle = {
  width: "100%",
  padding: "0.6rem",
  border: "1px solid rgba(28,28,28,0.15)",
  background: "#fff",
  fontSize: "0.875rem",
};
const labelStyle = { display: "block", fontSize: "0.78rem", fontWeight: 600, marginBottom: "0.3rem" };
const fieldWrap = { marginBottom: "1rem" };

export default function CategoriesManager({ categories }: { categories: Category[] }) {
  const [editing, setEditing] = useState<Category | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const result = editing
        ? await updateCategory(editing.id, formData)
        : await createCategory(formData);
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
      await deleteCategory(id);
    });
  };

  const startEdit = (category: Category) => {
    setEditing(category);
    setShowForm(true);
  };

  const startCreate = () => {
    setEditing(null);
    setShowForm(true);
  };

  const grouped = categories.reduce<Record<string, Category[]>>((acc, cat) => {
    (acc[cat.group] ??= []).push(cat);
    return acc;
  }, {});

  return (
    <div>
      {!showForm && (
        <button
          onClick={startCreate}
          style={{ marginBottom: "1.5rem", padding: "0.7rem 1.4rem", background: "#1C1C1C", color: "#F7F3EA", border: "none", fontWeight: 600, fontSize: "0.85rem", cursor: "pointer" }}
        >
          + Add Category
        </button>
      )}

      {showForm && (
        <form
          action={handleSubmit}
          style={{ maxWidth: "560px", background: "#fff", border: "1px solid rgba(28,28,28,0.1)", padding: "1.5rem", marginBottom: "2rem" }}
        >
          <h3 style={{ fontWeight: 600, marginBottom: "1rem" }}>{editing ? "Edit Category" : "New Category"}</h3>

          <div style={fieldWrap}>
            <label style={labelStyle}>Name</label>
            <input name="name" required defaultValue={editing?.name ?? ""} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Slug</label>
            <input name="slug" required defaultValue={editing?.slug ?? ""} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Group</label>
            <select name="group" defaultValue={editing?.group ?? GROUPS[0]} style={inputStyle}>
              {GROUPS.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Description</label>
            <textarea name="description" rows={2} defaultValue={editing?.description ?? ""} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.85rem" }}>
              <input type="checkbox" name="published" defaultChecked={editing?.published ?? true} /> Published
            </label>
          </div>

          <div style={{ display: "flex", gap: "0.75rem" }}>
            <button
              type="submit"
              disabled={isPending}
              style={{ padding: "0.7rem 1.4rem", background: "#C8A96B", color: "#1C1C1C", border: "none", fontWeight: 600, cursor: "pointer" }}
            >
              {isPending ? "Saving…" : editing ? "Save Changes" : "Add Category"}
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

      {Object.keys(grouped).length === 0 && <p style={{ color: "#59616A" }}>No categories yet.</p>}

      {Object.entries(grouped).map(([group, items]) => (
        <div key={group} style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "0.9rem", fontWeight: 600, marginBottom: "0.5rem", color: "#59616A" }}>{group}</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {items.map((category) => (
              <div
                key={category.id}
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff", border: "1px solid rgba(28,28,28,0.1)", padding: "0.85rem 1rem" }}
              >
                <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>{category.name}</span>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button onClick={() => startEdit(category)} style={{ padding: "0.4rem 0.8rem", border: "1px solid rgba(28,28,28,0.2)", background: "#fff", fontSize: "0.7rem", cursor: "pointer" }}>
                    Edit
                  </button>
                  <button onClick={() => handleDelete(category.id, category.name)} style={{ padding: "0.4rem 0.8rem", border: "1px solid #fca5a5", background: "#fff", color: "#b91c1c", fontSize: "0.7rem", cursor: "pointer" }}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}