"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createClient();
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/admin/reset-password`,
    });

    setLoading(false);
    if (resetError) {
      setError("Something went wrong. Please try again.");
      return;
    }
    setSent(true);
  };

  if (sent) {
    return (
      <p style={{ color: "#F7F3EA", textAlign: "center" }}>
        If an account exists for that email, a reset link has been sent. Check your inbox.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: "1.5rem" }}>
        <label style={{ display: "block", color: "#F7F3EA", fontSize: "0.875rem", marginBottom: "0.375rem" }}>
          Email
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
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
        {loading ? "Sending…" : "Send Reset Link"}
      </button>
    </form>
  );
}