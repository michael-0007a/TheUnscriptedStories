import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import data from "@/content/site.json";
import contact from "@/content/contact.json";

/** Mast footer: the closing line and its action, the mark set large, then the real links. */
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="content-shell footer-main">
        <div className="footer-close">
          <h2>Let’s make something worth keeping.</h2>
          <Link href="/contact" className="brand-button">
            Tell us about your day
          </Link>
        </div>
        <div className="footer-identity">
          <BrandLogo className="footer-brand" />
          <p>
            Real people. Real moments.
            <span className="signoff">Always unscripted.</span>
          </p>
        </div>
      </div>
      <div className="content-shell footer-bottom">
        <p>{data.contact.description2}</p>
        <ul>
          <li>
            <a
              href={contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </li>
          <li>
            <a
              href={`https://wa.me/${contact.whatsappNumber.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </li>
          <li>
            <Link href="/contact">Inquire</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
