import ResetPasswordForm from "@/components/ResetPasswordForm";

export default function ResetPasswordPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#1C1C1C",
        padding: "2rem",
      }}
    >
      <div style={{ width: "100%", maxWidth: "360px" }}>
        <h1 style={{ color: "#F7F3EA", fontSize: "1.5rem", marginBottom: "1.5rem", textAlign: "center" }}>
          Set a New Password
        </h1>
        <ResetPasswordForm />
      </div>
    </main>
  );
}