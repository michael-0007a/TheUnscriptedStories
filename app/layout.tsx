import type { Metadata, Viewport } from "next";
import data from "@/content/site.json";
import contact from "@/content/contact.json";
import { Navigation } from "@/components/Navigation";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";
import "./brand.css";
import "./hero.css";
import "./site.css";
import "./motion.css";
import "./refinements.css";
import { BrandIntro } from "@/components/BrandIntro";

const { seo, navigation } = data;
export const metadata: Metadata = {
  metadataBase: new URL(seo.url),
  title: seo.title,
  description: seo.description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: navigation.brand,
    title: seo.title,
    description: seo.socialDescription,
    images: [seo.socialImage],
    url: seo.url,
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.socialDescription,
    images: [seo.socialImage],
  },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#050505",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: navigation.brand,
    description:
      "Cinematic wedding films and photography, shot in an observational documentary style.",
    url: seo.url,
    email: contact.email,
    sameAs: [
      contact.instagram,
      `https://wa.me/${contact.whatsappNumber.replace(/\D/g, "")}`,
    ],
  };
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Allura&family=Poppins:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="antialiased selection:bg-brand selection:text-black">
        <BrandIntro>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <Navigation />
          <main id="main-content" tabIndex={-1}>
            <div id="smooth-content">{children}</div>
          </main>
          <SiteFooter />
        </BrandIntro>
      </body>
    </html>
  );
}

