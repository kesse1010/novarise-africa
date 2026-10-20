import AdminSidebar from "@/components/admin/AdminSidebar";

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex" }}>
      <AdminSidebar />
      <main
        style={{
          flex: 1,
          padding: "2.5rem",
          background: "#F7F3EA",
          minHeight: "100vh",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Centered watermark logo, fixed within the content area (accounting for the 240px sidebar) */}
        <img
          src="/images/logo/logo.png"
          alt=""
          aria-hidden="true"
          style={{
            position: "fixed",
            top: "50%",
            left: "calc(50% + 120px)",
            transform: "translate(-50%, -50%)",
            width: "560px",
            maxWidth: "55vw",
            opacity: 0.14,
            mixBlendMode: "multiply",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
      </main>
    </div>
  );
}