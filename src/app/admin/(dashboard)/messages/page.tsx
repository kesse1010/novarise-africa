import { createClient } from "@/lib/supabase/server";
import MessageRow from "@/components/admin/MessageRow";

export default async function MessagesPage() {
  const supabase = await createClient();
  const { data: messages, error } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 600, marginBottom: "0.25rem" }}>Contact Messages</h1>
      <p style={{ color: "#59616A", marginBottom: "2rem" }}>
        Submissions from the public contact form. Never publicly visible.
      </p>

      {error && <p style={{ color: "#b91c1c" }}>Couldn&apos;t load messages: {error.message}</p>}
      {!error && (!messages || messages.length === 0) && <p>No messages yet.</p>}

      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {messages?.map((message) => (
          <MessageRow key={message.id} message={message} />
        ))}
      </div>
    </div>
  );
}