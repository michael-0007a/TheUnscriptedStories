import type { Metadata, Viewport } from "next";
import data from "@/content/site.json";
import contact from "@/content/contact.json";
import { Navigation } from "@/components/Navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { BrandLogo } from "@/components/BrandLogo";
import { Motion } from "@/components/Motion";
import "./globals.css";
import { ViewTransition } from "react";
import { Allura, Gloock, Hanken_Grotesk } from "next/font/google";

const gloock = Gloock({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-gloock",
});
const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-hanken",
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
  themeColor: "#100e0a",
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
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${gloock.variable} ${hanken.variable} ${allura.variable}`}
    >
      <head>
        {/* Before first paint: show the splash once per visit, never under reduced motion; any input skips it. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(!sessionStorage.getItem("splash")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){var d=document.documentElement;d.dataset.splash=location.pathname==="/"?"pile":"";sessionStorage.setItem("splash","1");var o=function(){delete d.dataset.splash};["pointerdown","keydown","wheel","touchstart"].forEach(function(e){addEventListener(e,o,{once:true,passive:true})});setTimeout(o,location.pathname==="/"?5000:2400)}}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>
        {/* Two layers so the photographs can gather between the paper and the signature. */}
        <div className="brand-splash" aria-hidden="true">
          <div className="splash-bg" />
          <div className="splash-mark">
            <BrandLogo className="splash-logo" />
            <span className="splash-count" />
          </div>
          {/* The signature's ink again, alone, in difference blend: a stencil over the photographs while the disc keeps its colour. */}
          <div className="splash-mark splash-ink">
            <BrandLogo className="splash-logo" />
          </div>
        </div>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navigation />
        <main id="main-content" tabIndex={-1}>
          <div id="smooth-content">
            <ViewTransition default="page">
              {/* One element, so the whole page moves as one piece in the curtain (React names each top-level child separately). */}
              <div className="page-root">{children}</div>
            </ViewTransition>
          </div>
        </main>
        <SiteFooter />
        <Motion />
      </body>
    </html>
  );
}

