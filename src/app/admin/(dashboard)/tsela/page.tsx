import Link from "next/link";

export default function TselaIndexPage() {
  const linkStyle = {
    display: "block",
    padding: "1.25rem",
    background: "#fff",
    border: "1px solid rgba(28,28,28,0.1)",
    marginBottom: "0.75rem",
    fontWeight: 600,
  };

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 600, marginBottom: "0.25rem" }}>TSELA</h1>
      <p style={{ color: "#59616A", marginBottom: "2rem" }}>
        Manage the ~50 award categories, editions, and winners.
      </p>
      <Link href="/admin/tsela/categories" style={linkStyle}>Categories →</Link>
      <Link href="/admin/tsela/editions" style={linkStyle}>Editions →</Link>
      <Link href="/admin/tsela/winners" style={linkStyle}>Winners →</Link>
    </div>
  );
}