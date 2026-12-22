import type { Metadata } from "next";
import Image from "next/image";
import SeoFooter from "@/components/SeoFooter";
import SeoHeader from "@/components/SeoHeader";
import { articles } from "@/data/articles";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Conseils beauté & bien-être",
  description:
    "Conseils beauté et bien-être à Dakar : visage, hammam, mains et pieds, cheveux et routines adaptées aux prestations de DEB BEAUTÉ SPA.",
  alternates: {
    canonical: "/conseils",
  },
  openGraph: {
    title: "Conseils beauté & bien-être — DEB BEAUTÉ SPA",
    description:
      "Découvrez nos conseils pratiques sur les soins du visage, le spa, les cheveux et l'entretien beauté.",
    url: "/conseils",
  },
};

export default function ConseilsPage() {
  const categories = Array.from(new Set(articles.map((article) => article.category)));

  return (
    <>
      <SeoHeader />
      <main className="seo-page">
        <section className="seo-hero conseils-hero">
          <div className="section-shell seo-hero-content">
            <p className="eyebrow">Conseils beauté & bien-être</p>
            <h1>Nos conseils pour prendre soin de vous</h1>
            <p>
              Retrouvez des conseils pratiques pour mieux comprendre les soins du visage, les rituels de bien-être, l'entretien des mains et des pieds et les routines capillaires.
            </p>
            <a className="button button-gold" href="/prestations">
              Découvrir les prestations
            </a>
          </div>
        </section>

        <section className="section">
          <div className="section-shell">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Le magazine DEB BEAUTÉ SPA</p>
                <h2>Nos conseils beauté</h2>
              </div>
              <p>Des informations claires pour organiser une routine adaptée à vos besoins.</p>
            </div>

            <div className="article-category-list" aria-label="Catégories des conseils">
              {categories.map((category) => (
                <span key={category}>{category}</span>
              ))}
            </div>

            <div className="article-grid">
              {articles.map((article) => (
                <article className="article-card" key={article.slug}>
                  <a className="article-card-image" href={`/conseils/${article.slug}`} aria-label={`Lire l'article ${article.title}`}>
                    <Image
                      src={article.image}
                      alt={article.imageAlt}
                      width={1200}
                      height={900}
                      sizes="(max-width: 760px) 100vw, (max-width: 980px) 50vw, 33vw"
                    />
                  </a>
                  <div className="article-card-content">
                    <p>{article.category}</p>
                    <h2><a href={`/conseils/${article.slug}`}>{article.title}</a></h2>
                    <span>{article.excerpt}</span>
                    <a className="article-read-link" href={`/conseils/${article.slug}`}>
                      Lire l'article
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section">
          <div className="section-shell seo-booking-strip">
            <div>
              <p className="section-kicker">Besoin d'une orientation ?</p>
              <h2>Découvrez les soins adaptés à vos besoins.</h2>
            </div>
            <a
              className="button button-gold"
              href={`https://wa.me/${siteConfig.whatsappPrimary}?text=${encodeURIComponent("Bonjour DEB BEAUTÉ SPA, j'aimerais obtenir des conseils sur une prestation.")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Demander conseil
            </a>
          </div>
        </section>
      </main>
      <SeoFooter />
      <a
        className="floating-whatsapp"
        href={`https://wa.me/${siteConfig.whatsappPrimary}?text=${encodeURIComponent("Bonjour DEB BEAUTÉ SPA, j'aimerais obtenir des conseils beauté.")}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter DEB BEAUTÉ SPA sur WhatsApp"
      >
        <span aria-hidden="true">W</span>
        <span>WhatsApp</span>
      </a>
    </>
  );
}
