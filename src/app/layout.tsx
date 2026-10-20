import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "NovaRise Africa",
  description: "Empowering Excellence. Inspiring Africa.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}