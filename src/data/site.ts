export const siteConfig = {
  name: "DEB BEAUTÉ SPA",
  slogan: "Prenez soin de vous… On s'occupe du reste !",
  signature: "Votre beauté, notre priorité.",
  location: "Baobab, Dakar, Sénégal",
  website: "https://debbeautespa.sn",
  phones: {
    primary: "+221 77 746 97 39",
    secondary: "+221 77 637 30 45",
  },
  whatsappPrimary: "221777469739",
  whatsappSecondary: "221776373045",
  tiktok: "https://www.tiktok.com/@debbeaute",
  instagram: "https://www.instagram.com/deb_beaute1",
  facebook: "https://www.facebook.com/ndeye.sene.319/",
};

export type ServiceCategory = {
  slug: string;
  name: string;
  seoTitle: string;
  shortName: string;
  description: string;
  image: string;
  services: { slug: string; name: string; description: string }[];
};

export const categories: ServiceCategory[] = [
  {
    slug: "spa-bien-etre",
    name: "Spa & Bien-être",
    seoTitle: "Spa à Dakar",
    shortName: "SPA",
    description: "Des moments de détente pensés pour vous ressourcer.",
    image: "/images/spa.jpg",
    services: [
      { slug: "hammam", name: "Hammam", description: "Un rituel de chaleur et de relaxation." },
      { slug: "damp-traditionnel", name: "Damp traditionnel", description: "Un soin traditionnel favorisant la détente." },
      { slug: "lavage-traditionnel", name: "Lavage traditionnel", description: "Une attention délicate pour nettoyer et revitaliser." },
      { slug: "maderotherapie", name: "Madérothérapie", description: "Une technique de modelage réalisée avec des outils spécifiques." },
    ],
  },
  {
    slug: "soins-visage",
    name: "Soins du visage",
    seoTitle: "Soins du visage à Dakar",
    shortName: "VISAGE",
    description: "Une routine adaptée pour retrouver éclat et confort.",
    image: "/images/huil_soin_visage.jfif",
    services: [
      { slug: "soins-du-visage", name: "Soins du visage", description: "Un soin personnalisé pour le nettoyage et l'entretien de la peau." },
      { slug: "beaute-entretien-visage", name: "Beauté et entretien du visage", description: "Une prestation dédiée à la beauté naturelle du visage." },
    ],
  },
  {
    slug: "manucure-pedicure",
    name: "Mains & Pieds",
    seoTitle: "Manucure et pédicure à Dakar",
    shortName: "ONGLES",
    description: "Des gestes précis pour des mains et des pieds impeccables.",
    image: "/images/massage_pied.jpg",
    services: [
      { slug: "manucure", name: "Manucure", description: "Soin esthétique des mains et des ongles." },
      { slug: "pedicure", name: "Pédicure", description: "Soin esthétique des pieds." },
      { slug: "onglerie", name: "Onglerie", description: "Pose et embellissement des ongles." },
    ],
  },
  {
    slug: "beaute-du-regard",
    name: "Beauté du regard",
    seoTitle: "Beauté du regard à Dakar",
    shortName: "REGARD",
    description: "Subtilité et précision pour mettre vos yeux en valeur.",
    image: "/images/regard.jpg",
    services: [
      { slug: "extensions-cils", name: "Extensions de cils", description: "Une pose adaptée pour étoffer et allonger le regard." },
      { slug: "epilation", name: "Épilation", description: "Épilation précise pour une finition nette." },
      { slug: "maquillage", name: "Maquillage", description: "Un maquillage adapté à vos envies et à l'occasion." },
    ],
  },
  {
    slug: "coiffure",
    name: "Coiffure & Cheveux",
    seoTitle: "Coiffure à Dakar",
    shortName: "COIFFURE",
    description: "Créativité, tresses, twists et coiffures sur mesure.",
    image: "/images/tress.jfif",
    services: [
      { slug: "coiffure-cheveux", name: "Coiffure", description: "Coiffage et mise en beauté des cheveux." },
      { slug: "tresses", name: "Tresses", description: "Réalisation de tresses aux styles variés." },
      { slug: "twists", name: "Twists", description: "Coiffures torsadées adaptées à vos cheveux." },
      { slug: "tubes", name: "Tubes", description: "Coiffure et finition sur demande." },
      { slug: "locks", name: "Locks", description: "Entretien et mise en beauté des locks." },
      { slug: "soins-perruques", name: "Soins de perruques", description: "Entretien et rénovation de perruques." },
      { slug: "traitements-capillaires", name: "Traitements capillaires", description: "Soins dédiés à la santé et à l'entretien des cheveux." },
    ],
  },
  {
    slug: "soins-capillaires-mizani",
    name: "Soins capillaires Mizani",
    seoTitle: "Soins capillaires Mizani à Dakar",
    shortName: "MIZANI",
    description: "Des rituels professionnels pour vos cheveux nappy, locks et twists.",
    image: "/images/Capillaire.jpg",
    services: [
      { slug: "traitement-profond-mizani", name: "Traitement profond Mizani", description: "Soin professionnel visant à nourrir et renforcer les cheveux." },
      { slug: "soin-cuir-chevelu", name: "Soin du cuir chevelu", description: "Entretien du cuir chevelu et des longueurs." },
      { slug: "traitement-anti-casse", name: "Traitement anti-casse", description: "Un soin orienté vers la réduction de la casse." },
      { slug: "cheveux-nappy", name: "Soins pour cheveux nappy", description: "Hydratation, nutrition et définition adaptées aux textures bouclées." },
      { slug: "locks-twists", name: "Soins pour locks & twists", description: "Entretien ciblé pour nettoyer, nourrir et mettre en valeur." },
      { slug: "renovation-perruques", name: "Rénovation de perruques", description: "Remise en beauté et entretien professionnel." },
    ],
  },
];

export type Product = {
  name: string;
  category: "Soins du visage" | "Beauté" | "Soins capillaires";
  description: string;
  image: string;
  price?: string;
};

export const products: Product[] = [
  {
    name: "Produits de soins du visage",
    category: "Soins du visage",
    description: "Découvrez les soins pour le visage disponibles à l'institut.",
    image: "/images/huil.jfif",
  },
  {
    name: "Produits de beauté",
    category: "Beauté",
    description: "Sélection de produits de beauté proposée par DEB BEAUTÉ SPA.",
    image: "/images/beccss-body-care-products.jpg",
  },
  {
    name: "Gammes capillaires",
    category: "Soins capillaires",
    description: "Retrouvez les gammes adaptées à l'entretien et au soin des cheveux.",
    image: "/images/Hair product.jpg",
  },
];

export const gallery = [
  { image: "/images/spa.jpg", alt: "Ambiance de spa avec serviettes, pierres et bougies" },
  { image: "/images/huil_soin_visage.jfif", alt: "Sérum de soin pour le visage" },
  { image: "/images/massage_pied.jpg", alt: "Massage et soin des pieds" },
  { image: "/images/regard.jpg", alt: "Maquillage et beauté du regard" },
  { image: "/images/tress.jfif", alt: "Réalisation de tresses dans un salon" },
  { image: "/images/Hair product.jpg", alt: "Produits de soin capillaire" },
];

export function getCategoryBySlug(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getServiceBySlug(slug: string) {
  for (const category of categories) {
    const service = category.services.find((item) => item.slug === slug);
    if (service) return { category, service };
  }
  return undefined;
}
