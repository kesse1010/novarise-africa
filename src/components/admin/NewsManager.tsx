"use client";

import { useState, useTransition } from "react";
import { createNewsArticle, updateNewsArticle, deleteNewsArticle } from "@/lib/data/news";

interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  category: string | null;
  author: string | null;
  published: boolean;
}

const CATEGORIES = ["News", "Press Releases", "Announcements", "Interviews", "Articles", "Success Stories"];

const inputStyle = {
  width: "100%",
  padding: "0.6rem",
  border: "1px solid rgba(28,28,28,0.15)",
  background: "#fff",
  fontSize: "0.875rem",
};
const labelStyle = { display: "block", fontSize: "0.78rem", fontWeight: 600, marginBottom: "0.3rem" };
const fieldWrap = { marginBottom: "1rem" };

export default function NewsManager({ articles }: { articles: Article[] }) {
  const [editing, setEditing] = useState<Article | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const result = editing
        ? await updateNewsArticle(editing.id, formData)
        : await createNewsArticle(formData);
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
      await deleteNewsArticle(id);
    });
  };

  const startEdit = (article: Article) => {
    setEditing(article);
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
          + Add Article
        </button>
      )}

      {showForm && (
        <form
          action={handleSubmit}
          style={{ maxWidth: "600px", background: "#fff", border: "1px solid rgba(28,28,28,0.1)", padding: "1.5rem", marginBottom: "2rem" }}
        >
          <h3 style={{ fontWeight: 600, marginBottom: "1rem" }}>{editing ? "Edit Article" : "New Article"}</h3>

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
            <select name="category" defaultValue={editing?.category ?? CATEGORIES[0]} style={inputStyle}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Author</label>
            <input name="author" defaultValue={editing?.author ?? ""} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Excerpt (short summary)</label>
            <textarea name="excerpt" rows={2} defaultValue={editing?.excerpt ?? ""} style={inputStyle} />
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
              {isPending ? "Saving…" : editing ? "Save Changes" : "Create Article"}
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
        {articles.length === 0 && <p style={{ color: "#59616A" }}>No articles yet.</p>}
        {articles.map((article) => (
          <div
            key={article.id}
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff", border: "1px solid rgba(28,28,28,0.1)", padding: "1rem" }}
          >
            <div>
              <span style={{ fontWeight: 600 }}>{article.title}</span>
              <div style={{ fontSize: "0.8rem", color: "#59616A", marginTop: "0.2rem" }}>
                {article.category} · {article.published ? "Published" : "Draft"}
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button onClick={() => startEdit(article)} style={{ padding: "0.5rem 0.9rem", border: "1px solid rgba(28,28,28,0.2)", background: "#fff", fontSize: "0.75rem", cursor: "pointer" }}>
                Edit
              </button>
              <button onClick={() => handleDelete(article.id, article.title)} style={{ padding: "0.5rem 0.9rem", border: "1px solid #fca5a5", background: "#fff", color: "#b91c1c", fontSize: "0.75rem", cursor: "pointer" }}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}