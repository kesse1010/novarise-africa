"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);
    if (signInError) {
      setError("Incorrect email or password.");
      return;
    }
    router.push("/admin");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: "1rem" }}>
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
      <div style={{ marginBottom: "1.5rem" }}>
        <label style={{ display: "block", color: "#F7F3EA", fontSize: "0.875rem", marginBottom: "0.375rem" }}>
          Password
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
      <div style={{ textAlign: "right", marginBottom: "1.5rem" }}>
        <a href="/admin/forgot-password" style={{ color: "#C8A96B", fontSize: "0.8125rem" }}>
          Forgot password?
        </a>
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
        {loading ? "Signing in…" : "Sign In"}
      </button>
    </form>
  );
}