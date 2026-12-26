"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { categories, gallery, products, siteConfig, type Product } from "@/data/site";

function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.96L.06 24l6.28-1.65a11.9 11.9 0 0 0 5.7 1.46h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.17-3.42-8.43Zm-8.47 18.3h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.82 9.82 0 0 1-1.51-5.26c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c-.01 5.47-4.46 9.88-9.92 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.08-.3-.15-1.26-.47-2.4-1.49-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.21 5.1 4.5.71.31 1.27.49 1.7.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"/>
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14.2 3h3c.2 2.2 1.5 3.9 3.8 4.7v3.2a9.4 9.4 0 0 1-3.8-1.4v5.2a6.4 6.4 0 1 1-6.4-6.4c.4 0 .8 0 1.2.1v3.3a3.2 3.2 0 1 0 2.2 3V3Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.8" r=".8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-8h2.8l.4-3h-3.2V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.4-.1-2.6-.1-2.6 0-4.3 1.5-4.3 4.4V10H7v3h2.9v8h3.6Z" />
    </svg>
  );
}

function buildWhatsAppUrl(phone: string, message: string) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function scrollRevealProps(delay = 0, initialScale = 1) {
  return {
    "data-scroll-reveal": "",
    initial: { opacity: 0, y: 24, scale: initialScale },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: { once: true, amount: 0.18 },
    transition: { duration: 0.65, delay, ease: "easeOut" as const },
  };
}

const bookingSteps = [
  {
    number: "01",
    title: "Choisir",
    description: "Choisissez une prestation, puis indiquez la date et l'heure souhaitées.",
  },
  {
    number: "02",
    title: "Envoyer la demande",
    description: "Transmettez votre demande à l'institut via WhatsApp.",
  },
  {
    number: "03",
    title: "Confirmation par l'institut",
    description: "L'institut vérifie votre demande et vous confirme la disponibilité.",
  },
];

export default function DebBeaute() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalService, setModalService] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("Toutes");
  const [query, setQuery] = useState("");
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const bookingStepsRef = useRef<HTMLElement | null>(null);
  const [activeBookingStep, setActiveBookingStep] = useState(0);
  const { scrollYProgress: bookingStepsProgress } = useScroll({
    target: bookingStepsRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(bookingStepsProgress, "change", (progress) => {
    const nextStep = Math.min(bookingSteps.length - 1, Math.floor(progress * bookingSteps.length));
    setActiveBookingStep((current) => current === nextStep ? current : nextStep);
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = modalService || lightbox ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [modalService, lightbox]);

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

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = selectedCategory === "Toutes" || product.category === selectedCategory;
      const matchesQuery = `${product.name} ${product.description} ${product.category}`.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-shell">
          <a className="brand" href="#accueil" aria-label="DEB BEAUTÉ SPA - Accueil" onClick={closeMenu}>
            <Image className="brand-logo" src="/Logo_Deb_Beaute.png" alt="DEB BEAUTÉ" width={1840} height={854} preload />
            <span className="brand-spa">SPA</span>
          </a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-controls="primary-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}>
            <span />
            <span />
            <span />
          </button>
          <nav id="primary-navigation" className={`main-nav ${menuOpen ? "open" : ""}`} aria-label="Navigation principale">
            <div className="mobile-nav-heading">
              <span>DEB BEAUTÉ SPA</span>
              <p>Beauté · Bien-être · Élégance</p>
            </div>
            <div className="mobile-nav-links">
              <a href="#accueil" onClick={closeMenu}><span>Accueil</span><span aria-hidden="true">01</span></a>
              <a href="#apropos" onClick={closeMenu}><span>À propos</span><span aria-hidden="true">02</span></a>
              <a href="/prestations" onClick={closeMenu}><span>Prestations</span><span aria-hidden="true">03</span></a>
              <a href="/conseils" onClick={closeMenu}><span>Conseils</span><span aria-hidden="true">04</span></a>
              <a href="#realisations" onClick={closeMenu}><span>Réalisations</span><span aria-hidden="true">05</span></a>
              <a href="#produits" onClick={closeMenu}><span>Produits</span><span aria-hidden="true">06</span></a>
              <a href="/contact" onClick={closeMenu}><span>Contact</span><span aria-hidden="true">07</span></a>
            </div>
            <div className="mobile-nav-booking">
              <p>Baobab · Dakar</p>
              <button className="nav-reserve" type="button" onClick={() => { setModalService("Prestation à choisir"); closeMenu(); }}>Prendre rendez-vous</button>
            </div>
          </nav>
        </div>
        {menuOpen && <button className="menu-backdrop" type="button" aria-label="Fermer le menu" onClick={closeMenu} />}
      </header>

      <main>
        <section id="accueil" className="hero">
          <div className="hero-image">
            <Image
              src="/images/Hair product.jpg"
              alt="Femme aux cheveux texturés entourée de produits de soin capillaire"
              fill
              preload
              sizes="(max-width: 760px) 100vw, 48vw"
            />
          </div>
          <div className="hero-overlay" />
          <div className="hero-content reveal">
            <p className="eyebrow">INSTITUT DE BEAUTÉ · BAOBAB, DAKAR</p>
            <h1>DEB BEAUTÉ <em>SPA</em></h1>
            <p className="hero-slogan">{siteConfig.slogan}</p>
            <p className="hero-copy">Votre adresse beauté à Dakar pour prendre soin de votre visage, de vos cheveux et de votre bien-être.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="/prestations">Découvrir nos prestations <ArrowIcon /></a>
              <button className="button button-outline" type="button" onClick={() => setModalService("Prestation à choisir")}>Prendre rendez-vous</button>
            </div>
            <div className="hero-location">
              <span aria-hidden="true" />
              <span>{siteConfig.location}</span>
            </div>
          </div>
          <a className="scroll-cue" href="#apropos" aria-label="Découvrir la suite">
            <span />
          </a>
        </section>

        <section id="apropos" className="about section">
          <div className="section-shell about-grid">
            <div className="about-visual">
              <Image src="/images/About.jfif" alt="Application d'huile lors d'un soin du corps au spa" width={736} height={1104} sizes="(max-width: 760px) 100vw, 50vw" priority />
              <div className="about-seal">
                <Image className="about-seal-logo" src="/Logo_Deb_Beaute.png" alt="Logo DEB BEAUTÉ SPA" width={1840} height={854} />
              </div>
            </div>
            <div className="about-copy">
              <p className="section-kicker">Notre univers</p>
              <motion.h2 {...scrollRevealProps()}>La beauté commence quand on prend soin de soi.</motion.h2>
              <p>DEB BEAUTÉ SPA est un institut de beauté situé à Baobab, Dakar, dédié à la beauté, au bien-être et à l'élégance des femmes.</p>
              <p>De la coiffure aux soins du visage, en passant par le spa, les mains, les pieds et le regard, nous créons une expérience attentive dans un univers chaleureux.</p>
              <div className="signature">Votre beauté, notre priorité.</div>
            </div>
          </div>
        </section>

        <section id="prestations" className="services section">
          <div className="section-shell">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Notre savoir-faire</p>
                <motion.h2 {...scrollRevealProps()}>Nos prestations</motion.h2>
              </div>
              <p>Chaque soin est proposé avec attention, douceur et professionnalisme.</p>
            </div>
            <div className="category-grid">
              {categories.map((category, index) => (
                <motion.article
                  className="category-card"
                  key={category.name}
                  {...scrollRevealProps(index * 0.06, 0.95)}
                  whileHover={{ y: -3 }}
                >
                  <div className="card-image">
                    <Image src={category.image} alt={category.name} width={1200} height={900} sizes="(max-width: 760px) 100vw, (max-width: 980px) 50vw, 33vw" />
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="card-content">
                    <p>{category.shortName}</p>
                    <h3>{category.name}</h3>
                    <span>{category.description}</span>
                    <div className="card-actions">
                      <a href={`/prestations/${category.slug}`}>Découvrir <ArrowIcon /></a>
                      <button type="button" onClick={() => setModalService(category.services[0].name)}>Réserver</button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            <div className="service-directory">
              <motion.h3 className="service-directory-title" {...scrollRevealProps()}>
                Tous nos soins en détail
              </motion.h3>
              {categories.map((category) => (
                <motion.details key={category.name} {...scrollRevealProps()}>
                  <summary>{category.name}<span>+</span></summary>
                  <div className="service-list">
                    {category.services.map((service) => (
                      <article key={service.name}>
                        <div>
                          <h4>{service.name}</h4>
                          <p>{service.description}</p>
                        </div>
                        <div className="service-actions">
                          <a href={`/prestations/${service.slug}`}>Voir</a>
                          <button type="button" onClick={() => setModalService(service.name)}>Réserver <ArrowIcon /></button>
                        </div>
                      </article>
                    ))}
                  </div>
                </motion.details>
              ))}
            </div>
          </div>
        </section>

        <section className="haircare section">
          <div className="haircare-image" />
          <div className="haircare-content">
            <p className="section-kicker">Rituels professionnels</p>
            <motion.h2 {...scrollRevealProps()}>Soins capillaires Mizani</motion.h2>
            <p>Des traitements professionnels pensés pour nourrir, réparer et sublimer différentes textures capillaires.</p>
            <ul>
              <li>Réparation en profondeur</li>
              <li>Nutrition du cuir chevelu</li>
              <li>Renforcement des cheveux</li>
              <li>Réduction de la casse</li>
              <li>Apport de brillance</li>
              <li>Définition des boucles</li>
            </ul>
            <button className="button button-gold" type="button" onClick={() => setModalService("Traitement profond Mizani")}>Demander conseil <ArrowIcon /></button>
          </div>
        </section>

        <section id="realisations" className="gallery-section section">
          <div className="section-shell">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Galerie</p>
                <motion.h2 {...scrollRevealProps()}>Nos réalisations</motion.h2>
              </div>
              <p>Un aperçu inspirant de l'univers beauté et bien-être.</p>
            </div>
            <div className="gallery-grid">
              {gallery.map((item, index) => (
                <motion.button
                  type="button"
                  key={item.image}
                  className={`gallery-item item-${index + 1}`}
                  onClick={() => setLightbox(item.image)}
                  aria-label={`Voir : ${item.alt} en grand`}
                  {...scrollRevealProps(index * 0.06, 0.95)}
                >
                  <Image src={item.image} alt={item.alt} width={1200} height={900} sizes="(max-width: 760px) 50vw, 33vw" />
                  <span>Voir <ArrowIcon /></span>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        <section className="why section">
          <div className="section-shell">
            <p className="section-kicker">Pourquoi nous choisir</p>
            <motion.h2 {...scrollRevealProps()}>Une expérience beauté pensée pour vous.</motion.h2>
            <div className="why-grid">
              {[
                ["01", "Diversité", "Plusieurs univers de beauté et de bien-être au même endroit."],
                ["02", "Attention", "Une écoute attentive pour comprendre vos envies."],
                ["03", "Professionnalisme", "Des prestations réalisées avec soin et précision."],
                ["04", "Confort", "Un espace accueillant où prendre du temps pour soi."],
              ].map(([number, title, text], index) => (
                <motion.article key={title} {...scrollRevealProps(index * 0.06, 0.95)}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="produits" className="products section">
          <div className="section-shell">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Boutique</p>
                <motion.h2 {...scrollRevealProps()}>Nos produits</motion.h2>
              </div>
              <p>Les soins disponibles à l'institut peuvent être découverts avant votre visite.</p>
            </div>
            <div className="product-tools">
              <label>
                <span>Rechercher</span>
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Nom ou catégorie" />
              </label>
              <div className="filters" aria-label="Filtrer les produits">
                {["Toutes", "Soins du visage", "Beauté", "Soins capillaires"].map((category) => (
                  <button type="button" className={selectedCategory === category ? "active" : ""} key={category} onClick={() => setSelectedCategory(category)}>{category}</button>
                ))}
              </div>
            </div>
            {filteredProducts.length ? (
              <div className="product-grid">
                {filteredProducts.map((product: Product, index) => (
                  <motion.article
                    className="product-card"
                    key={product.name}
                    {...scrollRevealProps(index * 0.06, 0.95)}
                    whileHover={{ y: -3 }}
                  >
                    <div className="product-image"><Image src={product.image} alt={product.name} width={736} height={920} sizes="(max-width: 760px) 100vw, 33vw" /></div>
                    <div className="product-content">
                      <p>{product.category}</p>
                      <h3>{product.name}</h3>
                      <span>{product.description}</span>
                      {product.price && <strong>{product.price}</strong>}
                      <a href={buildWhatsAppUrl(siteConfig.whatsappPrimary, `Bonjour DEB BEAUTÉ SPA, je souhaite commander : ${product.name}. Merci de me communiquer les informations disponibles.`)} target="_blank" rel="noopener noreferrer">
                        Commander sur WhatsApp <WhatsAppIcon size={18} />
                      </a>
                    </div>
                  </motion.article>
                ))}
              </div>
            ) : (
              <p className="empty-state">Aucun produit ne correspond à cette recherche.</p>
            )}
          </div>
        </section>

        <section ref={bookingStepsRef} className="booking-steps section">
          <div className="booking-steps-sticky">
            <div className="section-shell">
              <div className="section-heading">
                <div>
                  <motion.h2 {...scrollRevealProps()}>Comment réserver</motion.h2>
                </div>
              </div>
              <div className="booking-steps-grid">
                {bookingSteps.map((step, index) => (
                  <motion.article
                    className="booking-step"
                    key={step.number}
                    data-scroll-reveal=""
                    initial={false}
                    animate={{
                      opacity: activeBookingStep === index ? 1 : 0.4,
                      y: activeBookingStep === index ? 0 : 12,
                      scale: activeBookingStep === index ? 1 : 0.97,
                    }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    aria-current={activeBookingStep === index ? "step" : undefined}
                  >
                    <span>{step.number}</span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact section">
          <div className="section-shell contact-grid">
            <div>
              <p className="section-kicker">Prenez rendez-vous</p>
              <motion.h2 {...scrollRevealProps()}>Une envie de vous faire belle ?</motion.h2>
              <p>Échangeons sur votre prestation et votre disponibilité.</p>
              <button className="button button-gold" type="button" onClick={() => setModalService("Prestation à choisir")}>Réserver sur WhatsApp <WhatsAppIcon /></button>
            </div>
            <motion.div className="contact-card" {...scrollRevealProps()}>
              <h3>DEB BEAUTÉ SPA</h3>
              <dl>
                <div><dt>Adresse</dt><dd>{siteConfig.location}</dd></div>
                <div><dt>Téléphone 1</dt><dd><a href={`tel:${siteConfig.phones.primary.replace(/\s/g, "")}`}>{siteConfig.phones.primary}</a></dd></div>
                <div><dt>Téléphone 2</dt><dd><a href={`tel:${siteConfig.phones.secondary.replace(/\s/g, "")}`}>{siteConfig.phones.secondary}</a></dd></div>
                <div>
                  <dt>Réseaux</dt>
                  <dd className="contact-social-links">
                    <a href={siteConfig.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok DEB BEAUTÉ SPA">
                      <TikTokIcon />
                    </a>
                    <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram DEB BEAUTÉ SPA">
                      <InstagramIcon />
                    </a>
                    <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook DEB BEAUTÉ SPA">
                      <FacebookIcon />
                    </a>
                  </dd>
                </div>
              </dl>
              <a className="seo-text-link" href="/contact">Voir la page Contact</a>
            </motion.div>
          </div>
        </section>
      </main>

      <footer>
        <div className="section-shell footer-grid">
          <div className="brand footer-brand">
            <Image className="brand-logo" src="/Logo_Deb_Beaute.png" alt="DEB BEAUTÉ" width={1840} height={854} />
            <span className="brand-spa">SPA</span>
          </div>
          <p>Beauté, bien-être, élégance.</p>
          <div className="footer-links">
            <a href={siteConfig.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>
            <a href="/prestations">Prestations</a>
            <a href="/conseils">Conseils</a>
            <a href="/contact">Contact</a>
          </div>
        </div>
      </footer>

      <a className="floating-whatsapp" href={buildWhatsAppUrl(siteConfig.whatsappPrimary, "Bonjour DEB BEAUTÉ SPA, j'aimerais prendre rendez-vous.")} target="_blank" rel="noopener noreferrer" aria-label="Contacter DEB BEAUTÉ SPA sur WhatsApp">
        <WhatsAppIcon size={24} />
        <span>WhatsApp</span>
      </a>

      {modalService && <BookingModal initialService={modalService} onClose={() => setModalService(null)} />}
      {lightbox && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image agrandie" onClick={() => setLightbox(null)}>
          <button type="button" aria-label="Fermer" onClick={() => setLightbox(null)}>×</button>
          <img src={lightbox} alt="Réalisation agrandie" onClick={(event) => event.stopPropagation()} />
        </div>
      )}
    </>
  );
}

function BookingModal({ initialService, onClose }: { initialService: string; onClose: () => void }) {
  const [name, setName] = useState("");
  const [service, setService] = useState(initialService);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [comment, setComment] = useState("");
  const [useSecondary, setUseSecondary] = useState(false);

  const allServices = categories.flatMap((category) => category.services.map((item) => item.name));

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const message = `Bonjour DEB BEAUTÉ SPA, je souhaite prendre rendez-vous.

Nom : ${name}
Prestation : ${service}
Date souhaitée : ${date}
Heure souhaitée : ${time}
${comment ? `Commentaire : ${comment}\n` : ""}
Merci de me confirmer la disponibilité.`;
    const phone = useSecondary ? siteConfig.whatsappSecondary : siteConfig.whatsappPrimary;
    window.open(buildWhatsAppUrl(phone, message), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
        <button className="modal-close" type="button" onClick={onClose} aria-label="Fermer">×</button>
        <p className="section-kicker">Demande de rendez-vous</p>
        <h2 id="booking-title">Votre beauté nous attend.</h2>
        <p className="modal-note">Cette demande doit être confirmée par l'institut. Aucun rendez-vous n'est automatiquement réservé.</p>
        <form onSubmit={submit}>
          <label>Votre nom<input required value={name} onChange={(event) => setName(event.target.value)} placeholder="Ex. Fatou" /></label>
          <label>Prestation souhaitée
            <select value={service} onChange={(event) => setService(event.target.value)} required>
              <option value="Prestation à choisir">Choisir une prestation</option>
              {allServices.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <div className="form-row">
            <label>Date souhaitée<input required type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
            <label>Heure préférée<input required type="time" value={time} onChange={(event) => setTime(event.target.value)} /></label>
          </div>
          <label>Commentaire (facultatif)<textarea value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Ex. occasion spéciale, cheveux naturels..." /></label>
          <label className="whatsapp-choice">
            <input type="checkbox" checked={useSecondary} onChange={(event) => setUseSecondary(event.target.checked)} />
            Utiliser le second numéro {siteConfig.phones.secondary}
          </label>
          <button className="button button-gold modal-submit" type="submit">Envoyer ma demande <WhatsAppIcon /></button>
        </form>
      </div>
    </div>
  );
}
