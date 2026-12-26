import type { Metadata } from "next";
import SeoFooter from "@/components/SeoFooter";
import SeoHeader from "@/components/SeoHeader";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez DEB BEAUTÉ SPA à Baobab, Dakar pour vos soins du visage, votre coiffure, votre hammam, votre manucure ou votre pédicure.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact — DEB BEAUTÉ SPA à Dakar",
    description:
      "Coordonnées et réservation WhatsApp de DEB BEAUTÉ SPA à Baobab, Dakar.",
    url: "/contact",
  },
};

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappPrimary}?text=${encodeURIComponent("Bonjour DEB BEAUTÉ SPA, j'aimerais obtenir des informations ou prendre rendez-vous.")}`;
  const whatsappSecondaryUrl = `https://wa.me/${siteConfig.whatsappSecondary}?text=${encodeURIComponent("Bonjour DEB BEAUTÉ SPA, j'aimerais obtenir des informations ou prendre rendez-vous.")}`;

  return (
    <>
      <SeoHeader />
      <main className="seo-page">
        <section className="seo-hero contact-seo-hero">
          <div className="section-shell seo-hero-content">
            <p className="eyebrow">DEB BEAUTÉ SPA · DAKAR</p>
            <h1>Contact et rendez-vous à Dakar</h1>
            <p>
              Retrouvez DEB BEAUTÉ SPA à Baobab, Dakar, et contactez l'institut pour obtenir des informations ou demander une réservation.
            </p>
            <a className="button button-gold" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              Réserver sur WhatsApp
            </a>
          </div>
        </section>

        <section className="section">
          <div className="section-shell seo-detail-layout">
            <article>
              <p className="section-kicker">Informations locales</p>
              <h2>DEB BEAUTÉ SPA à Baobab, Dakar</h2>
              <p>
                Pour une prestation beauté ou bien-être à Dakar, contactez directement DEB BEAUTÉ SPA. Les coordonnées téléphoniques ci-dessous permettent de demander des informations sur les soins disponibles.
              </p>
              <p>
                Consultez aussi nos prestations pour découvrir le spa, les soins du visage, la manucure, la pédicure, la beauté du regard et les soins capillaires.
              </p>
              <div className="seo-category-links">
                <a href="/prestations">Toutes les prestations</a>
                <a href="/prestations/spa-bien-etre">Spa à Dakar</a>
                <a href="/prestations/soins-visage">Soins du visage à Dakar</a>
                <a href="/prestations/manucure-pedicure">Manucure et pédicure à Dakar</a>
              </div>
            </article>
            <aside className="seo-detail-aside">
              <h2>Coordonnées</h2>
              <dl>
                <div><dt>Institut</dt><dd>DEB BEAUTÉ SPA</dd></div>
                <div><dt>Localisation</dt><dd>{siteConfig.location}</dd></div>
                <div><dt>Téléphone 1</dt><dd><a href={`tel:${siteConfig.phones.primary.replace(/\s/g, "")}`}>{siteConfig.phones.primary}</a></dd></div>
                <div><dt>Téléphone 2</dt><dd><a href={`tel:${siteConfig.phones.secondary.replace(/\s/g, "")}`}>{siteConfig.phones.secondary}</a></dd></div>
                <div><dt>TikTok</dt><dd><a href={siteConfig.tiktok} target="_blank" rel="noopener noreferrer">@debbeaute</a></dd></div>
              </dl>
              <a className="seo-text-link" href="/">Retour à l'accueil</a>
              <a className="seo-text-link" href="/prestations">Voir les prestations</a>
            </aside>
          </div>
        </section>

        <section className="contact section">
          <div className="section-shell seo-booking-strip">
            <div>
              <p className="section-kicker">Réserver par WhatsApp</p>
              <h2>Choisissez votre numéro de contact</h2>
            </div>
            <div className="contact-whatsapp-actions">
              <a className="button button-gold" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                WhatsApp 1
              </a>
              <a className="button button-outline" href={whatsappSecondaryUrl} target="_blank" rel="noopener noreferrer">
                WhatsApp 2
              </a>
            </div>
          </div>
        </section>
      </main>
      <SeoFooter />
      <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Contacter DEB BEAUTÉ SPA sur WhatsApp">
        <span aria-hidden="true">W</span>
        <span>WhatsApp</span>
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BeautySalon",
            name: "DEB BEAUTÉ SPA",
            url: "https://debbeautespa.sn",
            telephone: ["+221 77 746 97 39", "+221 77 637 30 45"],
            address: {
              "@type": "PostalAddress",
              addressNeighborhood: "Baobab",
              addressLocality: "Dakar",
              addressRegion: "Dakar",
              addressCountry: "SN",
            },
            areaServed: "Dakar",
            sameAs: [siteConfig.tiktok, siteConfig.instagram, siteConfig.facebook],
            logo: "https://debbeautespa.sn/Logo_Deb_Beaute.png",
          }),
        }}
      />
    </>
  );
}
