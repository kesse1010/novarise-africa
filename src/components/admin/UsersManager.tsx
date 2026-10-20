"use client";

import { useState, useTransition } from "react";
import { createAdminUser, updateUserRole, deleteAdminUser } from "@/lib/data/users";

interface AdminUser {
  id: string;
  user_id: string;
  full_name: string | null;
  role: string;
  email: string;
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

export default function UsersManager({ users }: { users: AdminUser[] }) {
  const [showForm, setShowForm] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const result = await createAdminUser(formData);
      setMessage(result.message ?? "");
      if (result.success) setShowForm(false);
    });
  };

  const handleRoleChange = (profileId: string, role: string) => {
    startTransition(async () => {
      await updateUserRole(profileId, role);
    });
  };

  const handleDelete = (profileId: string, userId: string, email: string) => {
    if (!confirm(`Remove admin access for ${email}? Their account will be deleted entirely.`)) return;
    startTransition(async () => {
      await deleteAdminUser(profileId, userId);
    });
  };

  return (
    <div>
      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          style={{ marginBottom: "1.5rem", padding: "0.7rem 1.4rem", background: "#1C1C1C", color: "#F7F3EA", border: "none", fontWeight: 600, fontSize: "0.85rem", cursor: "pointer" }}
        >
          + Add Admin User
        </button>
      )}

      {showForm && (
        <form
          action={handleSubmit}
          style={{ maxWidth: "480px", background: "#fff", border: "1px solid rgba(28,28,28,0.1)", padding: "1.5rem", marginBottom: "2rem" }}
        >
          <h3 style={{ fontWeight: 600, marginBottom: "1rem" }}>New Admin User</h3>

          <div style={fieldWrap}>
            <label style={labelStyle}>Full Name</label>
            <input name="full_name" required style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Email</label>
            <input name="email" type="email" required style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Temporary Password</label>
            <input name="password" type="password" required minLength={8} style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label style={labelStyle}>Role</label>
            <select name="role" defaultValue="editor" style={inputStyle}>
              <option value="editor">Editor</option>
              <option value="admin">Admin</option>
              <option value="super_admin">Super Admin</option>
            </select>
          </div>

          <div style={{ display: "flex", gap: "0.75rem" }}>
            <button
              type="submit"
              disabled={isPending}
              style={{ padding: "0.7rem 1.4rem", background: "#C8A96B", color: "#1C1C1C", border: "none", fontWeight: 600, cursor: "pointer" }}
            >
              {isPending ? "Creating…" : "Create User"}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              style={{ padding: "0.7rem 1.4rem", background: "transparent", border: "1px solid rgba(28,28,28,0.2)", cursor: "pointer" }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {message && <p style={{ marginBottom: "1rem", color: "#b91c1c" }}>{message}</p>}

      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        {users.map((user) => (
          <div
            key={user.id}
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff", border: "1px solid rgba(28,28,28,0.1)", padding: "1rem" }}
          >
            <div>
              <span style={{ fontWeight: 600 }}>{user.full_name}</span>
              <div style={{ fontSize: "0.8rem", color: "#59616A", marginTop: "0.2rem" }}>{user.email}</div>
            </div>
            <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
              <select
                defaultValue={user.role}
                onChange={(e) => handleRoleChange(user.id, e.target.value)}
                style={{ padding: "0.4rem", fontSize: "0.75rem", border: "1px solid rgba(28,28,28,0.2)" }}
              >
                <option value="editor">Editor</option>
                <option value="admin">Admin</option>
                <option value="super_admin">Super Admin</option>
              </select>
              <button
                onClick={() => handleDelete(user.id, user.user_id, user.email)}
                style={{ padding: "0.5rem 0.9rem", border: "1px solid #fca5a5", background: "#fff", color: "#b91c1c", fontSize: "0.75rem", cursor: "pointer" }}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}