"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";

export default function SeoHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <>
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
          <div className="mobile-nav-heading">
            <span>DEB BEAUTÉ SPA</span>
            <p>Beauté · Bien-être · Élégance</p>
          </div>
          <div className="mobile-nav-links">
            <a href="/" onClick={closeMenu}><span>Accueil</span><span aria-hidden="true">01</span></a>
            <a href="/#apropos" onClick={closeMenu}><span>À propos</span><span aria-hidden="true">02</span></a>
            <a href="/prestations" onClick={closeMenu}><span>Prestations</span><span aria-hidden="true">03</span></a>
            <a href="/conseils" onClick={closeMenu}><span>Conseils</span><span aria-hidden="true">04</span></a>
            <a href="/#realisations" onClick={closeMenu}><span>Réalisations</span><span aria-hidden="true">05</span></a>
            <a href="/#produits" onClick={closeMenu}><span>Produits</span><span aria-hidden="true">06</span></a>
            <a href="/contact" onClick={closeMenu}><span>Contact</span><span aria-hidden="true">07</span></a>
          </div>
          <div className="mobile-nav-booking">
            <p>Baobab · Dakar</p>
            <a
              className="nav-reserve"
              href={`https://wa.me/${siteConfig.whatsappPrimary}?text=${encodeURIComponent("Bonjour DEB BEAUTÉ SPA, j'aimerais prendre rendez-vous.")}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
            >
              Prendre rendez-vous
            </a>
          </div>
        </nav>
      </div>
      {menuOpen && <button className="menu-backdrop" type="button" aria-label="Fermer le menu" onClick={closeMenu} />}
    </header>
    </>
  );
}
