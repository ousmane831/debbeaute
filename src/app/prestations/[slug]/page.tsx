import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import SeoFooter from "@/components/SeoFooter";
import SeoHeader from "@/components/SeoHeader";
import {
  categories,
  getCategoryBySlug,
  getServiceBySlug,
  siteConfig,
} from "@/data/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return [
    ...categories.map((category) => ({ slug: category.slug })),
    ...categories.flatMap((category) =>
      category.services.map((service) => ({ slug: service.slug })),
    ),
  ];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  const serviceResult = getServiceBySlug(slug);

  if (category) {
    const title = category.seoTitle;
    return {
      title,
      description: `${category.description} Découvrez cette prestation chez DEB BEAUTÉ SPA à Baobab, Dakar.`,
      alternates: { canonical: `/prestations/${category.slug}` },
      openGraph: {
        title,
        description: `${category.description} Institut DEB BEAUTÉ SPA à Dakar.`,
        url: `/prestations/${category.slug}`,
        type: "website",
      },
    };
  }

  if (serviceResult) {
    const title = `${serviceResult.service.name} à Dakar`;
    return {
      title,
      description: `${serviceResult.service.description} Prenez connaissance de cette prestation proposée par DEB BEAUTÉ SPA à Baobab, Dakar.`,
      alternates: { canonical: `/prestations/${serviceResult.service.slug}` },
      openGraph: {
        title,
        description: `${serviceResult.service.description} DEB BEAUTÉ SPA, Baobab Dakar.`,
        url: `/prestations/${serviceResult.service.slug}`,
        type: "website",
      },
    };
  }

  return {};
}

export default async function PrestationPage({ params }: PageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  const serviceResult = getServiceBySlug(slug);

  if (!category && !serviceResult) notFound();

  const name = category?.seoTitle ?? serviceResult!.service.name;
  const description =
    category?.description ?? serviceResult!.service.description;
  const image =
    category?.image ?? serviceResult!.category.image;
  const parentCategory =
    category ?? serviceResult!.category;
  const siblingLinks = category
    ? category.services
    : categories
        .find((item) => item.slug === serviceResult!.category.slug)
        ?.services.filter((item) => item.slug !== serviceResult!.service.slug) ??
      [];

  const relatedCategories = categories
    .filter((item) => item.slug !== parentCategory.slug)
    .slice(0, 3);

  const whatsappMessage = `Bonjour DEB BEAUTÉ SPA, j'aimerais obtenir des informations sur : ${name}.`;
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappPrimary}?text=${encodeURIComponent(whatsappMessage)}`;
  const canonicalPath = `/prestations/${slug}`;

  return (
    <>
      <SeoHeader />
      <main className="seo-page">
        <section className="seo-detail-hero">
          <div className="section-shell seo-detail-grid">
            <div className="seo-detail-copy">
              <p className="eyebrow">DEB BEAUTÉ SPA · DAKAR</p>
              <h1>{category ? category.seoTitle : `${serviceResult!.service.name} à Dakar`}</h1>
              <p>{description}</p>
              <a className="button button-gold" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                Demander sur WhatsApp
              </a>
            </div>
            <div className="seo-detail-image">
              <Image
                src={image}
                alt={`${name} proposés à DEB BEAUTÉ SPA à Dakar`}
                width={1200}
                height={900}
                sizes="(max-width: 760px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-shell seo-detail-layout">
            <article>
              <p className="section-kicker">{parentCategory.shortName}</p>
              <h2>{name}</h2>
              <p>
                {description} Cette prestation fait partie de l'univers {parentCategory.name} proposé par DEB BEAUTÉ SPA à Baobab, Dakar.
              </p>
              <p>
                Pour connaître les options disponibles et obtenir les informations adaptées à votre besoin, contactez directement l'institut sur WhatsApp.
              </p>
            </article>
            <aside className="seo-detail-aside">
              <h2>Informations utiles</h2>
              <dl>
                <div><dt>Institut</dt><dd>DEB BEAUTÉ SPA</dd></div>
                <div><dt>Localisation</dt><dd>{siteConfig.location}</dd></div>
                <div><dt>Catégorie</dt><dd>{parentCategory.name}</dd></div>
              </dl>
              <a href="/prestations" className="seo-text-link">Voir toutes les prestations</a>
              <a href="/contact" className="seo-text-link">Adresse et contact</a>
            </aside>
          </div>
        </section>

        <section className="services section">
          <div className="section-shell">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Prestations complémentaires</p>
                <h2>Autres soins proposés</h2>
              </div>
              <p>Explorez les prestations liées à l'univers {parentCategory.name}.</p>
            </div>
            <div className="seo-related-grid">
              {category
                ? category.services.map((service) => (
                    <a href={`/prestations/${service.slug}`} className="seo-related-card" key={service.slug}>
                      <span>{parentCategory.shortName}</span>
                      <h3>{service.name}</h3>
                      <p>{service.description}</p>
                    </a>
                  ))
                : siblingLinks.map((service) => (
                    <a href={`/prestations/${service.slug}`} className="seo-related-card" key={service.slug}>
                      <span>{parentCategory.shortName}</span>
                      <h3>{service.name}</h3>
                      <p>{service.description}</p>
                    </a>
                  ))}
            </div>

            <div className="seo-category-links">
              {relatedCategories.map((item) => (
                <a href={`/prestations/${item.slug}`} key={item.slug}>{item.name}</a>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section">
          <div className="section-shell seo-booking-strip">
            <div>
              <p className="section-kicker">Prendre rendez-vous</p>
              <h2>{name} chez DEB BEAUTÉ SPA</h2>
            </div>
            <a className="button button-gold" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              Réserver sur WhatsApp
            </a>
          </div>
        </section>
      </main>
      <SeoFooter />
      <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label={`Contacter DEB BEAUTÉ SPA pour ${name}`}>
        <span aria-hidden="true">W</span>
        <span>WhatsApp</span>
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name,
            description,
            url: `https://debbeautespa.sn${canonicalPath}`,
            provider: {
              "@type": "BeautySalon",
              name: "DEB BEAUTÉ SPA",
              url: "https://debbeautespa.sn",
              telephone: ["+221 77 746 97 39", "+221 77 637 30 45"],
              sameAs: [siteConfig.tiktok, siteConfig.instagram, siteConfig.facebook],
              address: {
                "@type": "PostalAddress",
                addressLocality: "Dakar",
                addressRegion: "Dakar",
                addressCountry: "SN",
                addressNeighborhood: "Baobab",
              },
            },
            areaServed: "Dakar",
          }),
        }}
      />
    </>
  );
}
