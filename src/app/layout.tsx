import type { Metadata } from "next";
import "./globals.css";
import { ClickEffect } from "@/components/ui/click-effect";

const SITE_URL = "https://cybernetics-tech.vercel.app";

const LOGO_URL = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/c7eda8bf-0b51-4df9-bd1e-d810430a3d49/Cybernetic-Tech-Logo-1768224421817.png?width=8000&height=8000&resize=contain";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Cybernetics Tech",
  url: SITE_URL,
  logo: LOGO_URL,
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
    images: [{ url: LOGO_URL, alt: "Cybernetics Tech logo" }],
  },
  twitter: {
    card: "summary_large_image",
    images: [LOGO_URL],
  },
  icons: {
    icon: LOGO_URL,
    shortcut: LOGO_URL,
    apple: LOGO_URL,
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
