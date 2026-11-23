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
import { Motion } from "@/components/Motion";
import { ViewTransition } from "react";
import { Allura, Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
});
const allura = Allura({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-allura",
});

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
    url: seo.url,
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.socialDescription,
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
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} ${allura.variable}`}
    >
      <head>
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
            <div id="smooth-content">
              <ViewTransition default="page">{children}</ViewTransition>
            </div>
          </main>
          <SiteFooter />
          <Motion />
        </BrandIntro>
      </body>
    </html>
  );
}

