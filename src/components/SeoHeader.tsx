"use client";

import Image from "next/image";
import { useState } from "react";
import { siteConfig } from "@/data/site";

export default function SeoHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header scrolled">
      <div className="nav-shell">
        <a className="brand" href="/" aria-label="DEB BEAUTÉ SPA - Accueil" onClick={closeMenu}>
          <Image className="brand-logo" src="/Logo_Deb_Beaute.png" alt="Logo DEB BEAUTÉ SPA" width={1840} height={854} preload />
          <span className="brand-spa">SPA</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-controls="seo-primary-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav id="seo-primary-navigation" className={`main-nav ${menuOpen ? "open" : ""}`} aria-label="Navigation principale">
          <a href="/" onClick={closeMenu}>Accueil</a>
          <a href="/#apropos" onClick={closeMenu}>À propos</a>
          <a href="/prestations" onClick={closeMenu}>Prestations</a>
          <a href="/conseils" onClick={closeMenu}>Conseils</a>
          <a href="/#realisations" onClick={closeMenu}>Réalisations</a>
          <a href="/#produits" onClick={closeMenu}>Produits</a>
          <a href="/contact" onClick={closeMenu}>Contact</a>
          <a
            className="nav-reserve"
            href={`https://wa.me/${siteConfig.whatsappPrimary}?text=${encodeURIComponent("Bonjour DEB BEAUTÉ SPA, j'aimerais prendre rendez-vous.")}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            Réserver
          </a>
        </nav>
      </div>
    </header>
  );
}
