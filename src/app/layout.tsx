import type { Metadata } from "next";
import "./globals.css";
import { ClickEffect } from "@/components/ui/click-effect";

const SITE_URL = "https://cybernetics-tech.vercel.app";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Cybernetics Tech",
  url: SITE_URL,
  email: "cyberneticstech001@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Rajkot",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.linkedin.com/company/cybernetics-technologia",
    "https://github.com/NinadHirani",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Cybernetics Tech | IT Services in Rajkot, Gujarat",
    template: "%s | Cybernetics Tech",
  },
  description: "Cybernetics Tech provides reliable and affordable IT solutions for your business growth. End-to-end technology solutions tailored to your needs.",
  applicationName: "Cybernetics-Tech",
  appleWebApp: {
    title: "Cybernetics-Tech",
  },
  openGraph: {
    type: "website",
    siteName: "Cybernetics Tech",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
  },
  verification: {
    google: "UWHykeotugc6QJut4kG9SQ25BCR8_cI38-4Tnhdo5Nw", // This generates the <meta> tag
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
          <ClickEffect />
          {children}

      </body>
    </html>
  );
}
