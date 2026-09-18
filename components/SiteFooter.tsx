import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import data from "@/content/site.json";
import contact from "@/content/contact.json";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="content-shell footer-main">
        <div>
          <p className="eyebrow">A story only you can live</p>
          <h2>
            Let’s make something <em>worth keeping.</em>
          </h2>
          <Link href="/contact" className="brand-button">
            Tell us about your day <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="footer-identity">
          <BrandLogo className="footer-brand" />
          <p>
            Real people. Real moments.
            <br />
            Always unscripted.
          </p>
        </div>
      </div>
      <div className="content-shell footer-bottom">
        <p>{data.contact.description2}</p>
        <div>
          <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
            Instagram ↗
          </a>
          <a
            href={`https://wa.me/${contact.whatsappNumber.replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp ↗
          </a>
          <Link href="/contact">Inquire</Link>
        </div>
      </div>
    </footer>
  );
}
