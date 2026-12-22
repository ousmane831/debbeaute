import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import SeoFooter from "@/components/SeoFooter";
import SeoHeader from "@/components/SeoHeader";
import { articles, getArticleBySlug } from "@/data/articles";
import { siteConfig } from "@/data/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: `/conseils/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      url: `/conseils/${article.slug}`,
      type: "article",
      images: [
        {
          url: article.image,
          alt: article.imageAlt,
        },
      ],
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const relatedArticles = articles
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3);
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappPrimary}?text=${encodeURIComponent(`Bonjour DEB BEAUTÉ SPA, j'aimerais obtenir des informations concernant : ${article.title}.`)}`;

  return (
    <>
      <SeoHeader />
      <main className="seo-page article-page">
        <article>
          <header className="article-hero">
            <div className="section-shell article-hero-content">
              <nav className="breadcrumbs" aria-label="Fil d'Ariane">
                <a href="/">Accueil</a>
                <span>/</span>
                <a href="/conseils">Conseils</a>
                <span>/</span>
                <span>{article.category}</span>
              </nav>
              <p className="eyebrow">{article.category} · DEB BEAUTÉ SPA</p>
              <h1>{article.title}</h1>
              <p>{article.description}</p>
            </div>
          </header>

          <div className="section-shell article-layout">
            <div className="article-main">
              <figure className="article-featured-image">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  width={1200}
                  height={900}
                  sizes="(max-width: 760px) 100vw, 820px"
                  priority
                />
              </figure>

              {article.sections.map((section) => (
                <section className="article-section" key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets && (
                    <ul>
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <div className="article-callout">
                <h2>Besoin d'un avis sur une prestation ?</h2>
                <p>
                  Contactez DEB BEAUTÉ SPA pour connaître les prestations disponibles à Baobab, Dakar.
                </p>
                <a className="button button-gold" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  Demander conseil sur WhatsApp
                </a>
              </div>
            </div>

            <aside className="article-aside">
              <div>
                <h2>Prestations liées</h2>
                {article.relatedPrestations.map((prestation) => (
                  <a href={prestation.href} key={prestation.href}>
                    {prestation.label}
                  </a>
                ))}
              </div>
              <div>
                <h2>Informations</h2>
                <p>DEB BEAUTÉ SPA</p>
                <p>{siteConfig.location}</p>
                <a href="/contact">Voir la page Contact</a>
              </div>
            </aside>
          </div>
        </article>

        <section className="section article-next">
          <div className="section-shell">
            <div className="section-heading">
              <div>
                <p className="section-kicker">À lire ensuite</p>
                <h2>Autres conseils beauté</h2>
              </div>
              <a className="seo-text-link" href="/conseils">Tous les conseils</a>
            </div>
            <div className="related-articles-grid">
              {relatedArticles.map((item) => (
                <a className="related-article-card" href={`/conseils/${item.slug}`} key={item.slug}>
                  <Image src={item.image} alt={item.imageAlt} width={600} height={450} sizes="(max-width: 760px) 100vw, 33vw" />
                  <div>
                    <span>{item.category}</span>
                    <h3>{item.title}</h3>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SeoFooter />
      <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label={`Demander conseil sur WhatsApp à propos de ${article.title}`}>
        <span aria-hidden="true">W</span>
        <span>WhatsApp</span>
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.description,
            image: `https://debbeautespa.sn${article.image}`,
            mainEntityOfPage: `https://debbeautespa.sn/conseils/${article.slug}`,
            author: {
              "@type": "Organization",
              name: "DEB BEAUTÉ SPA",
              url: "https://debbeautespa.sn",
            },
            publisher: {
              "@type": "Organization",
              name: "DEB BEAUTÉ SPA",
              logo: {
                "@type": "ImageObject",
                url: "https://debbeautespa.sn/Logo_Deb_Beaute.webp",
              },
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Accueil",
                item: "https://debbeautespa.sn",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Conseils",
                item: "https://debbeautespa.sn/conseils",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: article.title,
                item: `https://debbeautespa.sn/conseils/${article.slug}`,
              },
            ],
          }),
        }}
      />
    </>
  );
}
