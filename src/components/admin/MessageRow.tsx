"use client";

import { useState, useTransition } from "react";
import { updateMessageStatus, deleteMessage } from "@/lib/data/messages";

interface Message {
  id: string;
  full_name: string;
  organisation: string | null;
  email: string;
  phone: string | null;
  reason: string | null;
  message: string;
  status: "new" | "read" | "archived";
  created_at: string;
}

const statusColors: Record<string, string> = {
  new: "#C8A96B",
  read: "#59616A",
  archived: "#a8a29e",
};

export default function MessageRow({ message }: { message: Message }) {
  const [expanded, setExpanded] = useState(false);
  const [status, setStatus] = useState(message.status);
  const [isPending, startTransition] = useTransition();

  const changeStatus = (next: "new" | "read" | "archived") => {
    startTransition(async () => {
      const result = await updateMessageStatus(message.id, next);
      if (result.success) setStatus(next);
    });
  };

  const handleDelete = () => {
    if (!confirm(`Delete the message from ${message.full_name}? This can't be undone.`)) return;
    startTransition(async () => {
      await deleteMessage(message.id);
    });
  };

  return (
    <div style={{ border: "1px solid rgba(28,28,28,0.1)", background: "#fff", padding: "1rem" }}>
      <button
        onClick={() => setExpanded((v) => !v)}
        style={{
          width: "100%",
          textAlign: "left",
          background: "none",
          border: "none",
          cursor: "pointer",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <span style={{ fontWeight: 600 }}>{message.full_name}</span>
          {message.organisation && (
            <span style={{ color: "#59616A", fontSize: "0.875rem" }}> · {message.organisation}</span>
          )}
          <span
            style={{
              marginLeft: "0.75rem",
              fontSize: "0.7rem",
              fontWeight: 600,
              textTransform: "uppercase",
              color: statusColors[status],
            }}
          >
            {status}
          </span>
          <div style={{ fontSize: "0.85rem", color: "#59616A", marginTop: "0.2rem" }}>
            {message.email} {message.reason && `· ${message.reason}`}
          </div>
        </div>
        <span style={{ fontSize: "0.75rem", color: "#59616A" }}>
          {new Date(message.created_at).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </span>
      </button>

      {expanded && (
        <div style={{ marginTop: "1rem", background: "#F7F3EA", padding: "1rem" }}>
          <p style={{ whiteSpace: "pre-wrap", fontSize: "0.9rem" }}>{message.message}</p>
          {message.phone && (
            <p style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "#59616A" }}>
              Phone: {message.phone}
            </p>
          )}
          <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem", flexWrap: "wrap" }}>
            <button
              disabled={isPending || status === "read"}
              onClick={() => changeStatus("read")}
              style={{ padding: "0.5rem 0.9rem", border: "1px solid rgba(28,28,28,0.2)", background: "#fff", fontSize: "0.75rem" }}
            >
              Mark as Read
            </button>
            <button
              disabled={isPending || status === "archived"}
              onClick={() => changeStatus("archived")}
              style={{ padding: "0.5rem 0.9rem", border: "1px solid rgba(28,28,28,0.2)", background: "#fff", fontSize: "0.75rem" }}
            >
              Archive
            </button>
            <button
              disabled={isPending}
              onClick={handleDelete}
              style={{ padding: "0.5rem 0.9rem", border: "1px solid #fca5a5", background: "#fff", color: "#b91c1c", fontSize: "0.75rem" }}
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}