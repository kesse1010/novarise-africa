"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (password.length < 8) {
      setLoading(false);
      setError("Password must be at least 8 characters.");
      return;
    }

    const supabase = createClient();
    const { error: updateError } = await supabase.auth.updateUser({ password });

    setLoading(false);
    if (updateError) {
      setError("Couldn't update password. The reset link may have expired — request a new one.");
      return;
    }
    setDone(true);
    setTimeout(() => {
      router.push("/admin/login");
    }, 2000);
  };

  if (done) {
    return (
      <p style={{ color: "#F7F3EA", textAlign: "center" }}>
        Password updated. Redirecting you to login…
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: "1.5rem" }}>
        <label style={{ display: "block", color: "#F7F3EA", fontSize: "0.875rem", marginBottom: "0.375rem" }}>
          New Password
        </label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "0.75rem",
            background: "transparent",
            border: "1px solid rgba(247,243,234,0.2)",
            color: "#F7F3EA",
          }}
        />
      </div>
      {error && <p style={{ color: "#f87171", fontSize: "0.875rem", marginBottom: "1rem" }}>{error}</p>}
      <button
        type="submit"
        disabled={loading}
        style={{
          width: "100%",
          padding: "0.875rem",
          background: "#C8A96B",
          color: "#1C1C1C",
          fontWeight: 600,
          border: "none",
          cursor: "pointer",
        }}
      >
        {loading ? "Updating…" : "Update Password"}
      </button>
    </form>
  );
}