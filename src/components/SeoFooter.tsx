import Image from "next/image";
import { siteConfig } from "@/data/site";

export default function SeoFooter() {
  return (
    <footer>
      <div className="section-shell footer-grid">
        <a className="brand footer-brand" href="/" aria-label="DEB BEAUTÉ SPA - Accueil">
          <Image className="brand-logo" src="/Logo_Deb_Beaute.webp" alt="Logo DEB BEAUTÉ SPA" width={1840} height={854} />
          <span className="brand-spa">SPA</span>
        </a>
        <p>Beauté, bien-être, élégance.</p>
        <div className="footer-links">
          <a href={siteConfig.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>
          <a href="/prestations">Prestations</a>
          <a href="/conseils">Conseils</a>
          <a href="/contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}
