import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const TITLE = "NovaRise Africa | Empowering Excellence. Inspiring Africa.";
const DESCRIPTION =
  "NovaRise Africa discovers, celebrates and develops Africa's next generation of leaders, innovators, researchers and changemakers. Home of the TSELA Awards.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s | NovaRise Africa" },
  description: DESCRIPTION,
  applicationName: "NovaRise Africa",
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: "NovaRise Africa",
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    images: [{ url: "/images/logo/logo.png", width: 512, height: 512, alt: "NovaRise Africa logo" }],
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/logo/logo.png"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "NovaRise Africa",
      url: SITE_URL,
      logo: SITE_URL + "/images/logo/logo.png",
      description: DESCRIPTION,
    },
    {
      "@type": "WebSite",
      name: "NovaRise Africa",
      url: SITE_URL,
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        {children}
      </body>
    </html>
  );
}