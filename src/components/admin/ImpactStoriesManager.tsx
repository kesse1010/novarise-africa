"use client";

import { useState, useTransition } from "react";
import { createStory, updateStory, deleteStory } from "@/lib/data/impact-stories";

interface Story {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  content: string | null;
  category: string | null;
  published: boolean;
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

export default function ImpactStoriesManager({ stories }: { stories: Story[] }) {
  const [editing, setEditing] = useState<Story | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const result = editing
        ? await updateStory(editing.id, formData)
        : await createStory(formData);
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
      await deleteStory(id);
    });
  };

  const startEdit = (story: Story) => {
    setEditing(story);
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
          + Add Story
        </button>
      )}

      {showForm && (
        <form
          action={handleSubmit}
          style={{ maxWidth: "600px", background: "#fff", border: "1px solid rgba(28,28,28,0.1)", padding: "1.5rem", marginBottom: "2rem" }}
        >
          <h3 style={{ fontWeight: 600, marginBottom: "1rem" }}>{editing ? "Edit Story" : "New Story"}</h3>

          <div style={fieldWrap}>
            <label style={labelStyle}>Title</label>
            <input name="title" required defaultValue={editing?.title ?? ""} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Slug (optional - leave blank to auto-generate from the title)</label>
            <input name="slug" defaultValue={editing?.slug ?? ""} style={inputStyle} placeholder="Leave blank to auto-generate" />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Category</label>
            <input name="category" defaultValue={editing?.category ?? ""} style={inputStyle} placeholder="e.g. Scholarship, Mentorship" />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Short Description</label>
            <textarea name="description" rows={2} defaultValue={editing?.description ?? ""} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Full Content</label>
            <textarea name="content" rows={6} defaultValue={editing?.content ?? ""} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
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
              {isPending ? "Saving…" : editing ? "Save Changes" : "Add Story"}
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
        {stories.length === 0 && <p style={{ color: "#59616A" }}>No stories yet.</p>}
        {stories.map((story) => (
          <div
            key={story.id}
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff", border: "1px solid rgba(28,28,28,0.1)", padding: "1rem" }}
          >
            <div>
              <span style={{ fontWeight: 600 }}>{story.title}</span>
              <div style={{ fontSize: "0.8rem", color: "#59616A", marginTop: "0.2rem" }}>
                {story.category} · {story.published ? "Published" : "Draft"}
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button onClick={() => startEdit(story)} style={{ padding: "0.5rem 0.9rem", border: "1px solid rgba(28,28,28,0.2)", background: "#fff", fontSize: "0.75rem", cursor: "pointer" }}>
                Edit
              </button>
              <button onClick={() => handleDelete(story.id, story.title)} style={{ padding: "0.5rem 0.9rem", border: "1px solid #fca5a5", background: "#fff", color: "#b91c1c", fontSize: "0.75rem", cursor: "pointer" }}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}