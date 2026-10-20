import AdminLoginForm from "@/components/AdminLoginForm";

export default function AdminLoginPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#1C1C1C",
        padding: "2rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Large faded watermark logo, centered behind everything */}
      <img
        src="/images/logo/logo.png"
        alt=""
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "700px",
          maxWidth: "90vw",
          opacity: 0.06,
          pointerEvents: "none",
        }}
      />

      <div style={{ width: "100%", maxWidth: "360px", position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          <img
            src="/images/logo/logo.png"
            alt="NovaRise Africa"
            style={{ width: "72px", height: "auto", margin: "0 auto" }}
          />
          <h1 style={{ color: "#F7F3EA", fontSize: "1.5rem", marginTop: "1rem" }}>
            NovaRise Africa — Admin
          </h1>
        </div>
        <AdminLoginForm />
      </div>
    </main>
  );
}