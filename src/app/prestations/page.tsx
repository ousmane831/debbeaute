import type { Metadata } from "next";
import Image from "next/image";
import SeoFooter from "@/components/SeoFooter";
import SeoHeader from "@/components/SeoHeader";
import { categories, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Prestations",
  description:
    "Découvrez les prestations de DEB BEAUTÉ SPA à Baobab, Dakar : spa, soins du visage, mains et pieds, beauté du regard, coiffure et soins Mizani.",
  alternates: {
    canonical: "/prestations",
  },
  openGraph: {
    title: "Prestations de DEB BEAUTÉ SPA à Dakar",
    description:
      "Spa, soins du visage, onglerie, beauté du regard, coiffure et soins capillaires à Baobab, Dakar.",
    url: "/prestations",
  },
};

export default function PrestationsPage() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappPrimary}?text=${encodeURIComponent("Bonjour DEB BEAUTÉ SPA, j'aimerais obtenir des informations sur vos prestations.")}`;

  return (
    <>
      <SeoHeader />
      <main className="seo-page">
        <section className="seo-hero">
          <div className="section-shell seo-hero-content">
            <p className="eyebrow">DEB BEAUTÉ SPA · DAKAR</p>
            <h1>Prestations beauté et bien-être à Dakar</h1>
            <p>
              À Baobab, DEB BEAUTÉ SPA propose plusieurs univers de beauté et de bien-être pour prendre soin du visage, des cheveux, des mains, des pieds et du regard.
            </p>
            <div className="seo-hero-actions">
              <a className="button button-gold" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                Demander des informations
              </a>
              <a className="seo-text-link" href="/contact">Voir les coordonnées de DEB BEAUTÉ SPA</a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-shell">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Notre savoir-faire</p>
                <h2>Nos univers de prestations</h2>
              </div>
              <p>Découvrez les soins et routines proposées par DEB BEAUTÉ SPA.</p>
            </div>
            <div className="category-grid">
              {categories.map((category) => (
                <article className="category-card" key={category.slug}>
                  <div className="card-image">
                    <Image src={category.image} alt={`${category.name} proposés à DEB BEAUTÉ SPA`} width={1200} height={900} sizes="(max-width: 760px) 100vw, (max-width: 980px) 50vw, 33vw" />
                  </div>
                  <div className="card-content">
                    <p>{category.shortName}</p>
                    <h2>{category.name}</h2>
                    <span>{category.description}</span>
                    <div className="seo-card-actions">
                      <a href={`/prestations/${category.slug}`} aria-label={`Découvrir ${category.name}`}>
                        Découvrir
                      </a>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Réserver ${category.name} sur WhatsApp`}
                      >
                        Réserver
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section">
          <div className="section-shell contact-grid">
            <div>
              <p className="section-kicker">Besoin d'une orientation ?</p>
              <h2>Échangeons sur votre prestation.</h2>
              <p>Contactez DEB BEAUTÉ SPA à Dakar pour demander les informations disponibles.</p>
              <a className="button button-gold" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                Contacter sur WhatsApp
              </a>
            </div>
            <div className="contact-card">
              <h3>DEB BEAUTÉ SPA</h3>
              <dl>
                <div><dt>Adresse</dt><dd>{siteConfig.location}</dd></div>
                <div><dt>Téléphone 1</dt><dd><a href={`tel:${siteConfig.phones.primary.replace(/\s/g, "")}`}>{siteConfig.phones.primary}</a></dd></div>
                <div><dt>Téléphone 2</dt><dd><a href={`tel:${siteConfig.phones.secondary.replace(/\s/g, "")}`}>{siteConfig.phones.secondary}</a></dd></div>
              </dl>
            </div>
          </div>
        </section>
      </main>
      <SeoFooter />
      <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Contacter DEB BEAUTÉ SPA sur WhatsApp">
        <span aria-hidden="true">W</span>
        <span>WhatsApp</span>
      </a>
    </>
  );
}
