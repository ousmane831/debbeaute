export const siteConfig = {
  name: "DEB BEAUTÉ SPA",
  slogan: "Prenez soin de vous… On s'occupe du reste !",
  signature: "Votre beauté, notre priorité.",
  location: "Baobab, Dakar, Sénégal",
  website: "https://www.debbeaute.sn",
  phones: {
    primary: "+221 77 746 97 39",
    secondary: "+221 77 637 30 45",
  },
  whatsappPrimary: "221777469739",
  whatsappSecondary: "221776373045",
  tiktok: "https://www.tiktok.com/@debbeaute",
};

export type ServiceCategory = {
  name: string;
  shortName: string;
  description: string;
  image: string;
  services: { name: string; description: string }[];
};

export const categories: ServiceCategory[] = [
  {
    name: "Spa & Bien-être",
    shortName: "SPA",
    description: "Des moments de détente pensés pour vous ressourcer.",
    image: "/images/spa.jpg",
    services: [
      { name: "Hammam", description: "Un rituel de chaleur et de relaxation." },
      { name: "Damp traditionnel", description: "Un soin traditionnel favorisant la détente." },
      { name: "Lavage traditionnel", description: "Une attention délicate pour nettoyer et revitaliser." },
      { name: "Madérothérapie", description: "Une technique de modelage réalisée avec des outils spécifiques." },
    ],
  },
  {
    name: "Soins du visage",
    shortName: "VISAGE",
    description: "Une routine adaptée pour retrouver éclat et confort.",
    image: "/images/visage.jpg",
    services: [
      { name: "Soins du visage", description: "Un soin personnalisé pour le nettoyage et l'entretien de la peau." },
      { name: "Beauté et entretien du visage", description: "Une prestation dédiée à la beauté naturelle du visage." },
    ],
  },
  {
    name: "Mains & Pieds",
    shortName: "ONGLES",
    description: "Des gestes précis pour des mains et des pieds impeccables.",
    image: "/images/mains.jpg",
    services: [
      { name: "Manucure", description: "Soin esthétique des mains et des ongles." },
      { name: "Pédicure", description: "Soin esthétique des pieds." },
      { name: "Onglerie", description: "Pose et embellissement des ongles." },
    ],
  },
  {
    name: "Beauté du regard",
    shortName: "REGARD",
    description: "Subtilité et précision pour mettre vos yeux en valeur.",
    image: "/images/regard.jpg",
    services: [
      { name: "Extensions de cils", description: "Une pose adaptée pour étoffer et allonger le regard." },
      { name: "Épilation", description: "Épilation précise pour une finition nette." },
      { name: "Maquillage", description: "Un maquillage adapté à vos envies et à l'occasion." },
    ],
  },
  {
    name: "Coiffure & Cheveux",
    shortName: "COIFFURE",
    description: "Créativité, tresses, twists et coiffures sur mesure.",
    image: "/images/salon-coiffure.png",
    services: [
      { name: "Coiffure", description: "Coiffage et mise en beauté des cheveux." },
      { name: "Tresses", description: "Réalisation de tresses aux styles variés." },
      { name: "Twists", description: "Coiffures torsadées adaptées à vos cheveux." },
      { name: "Tubes", description: "Coiffure et finition sur demande." },
      { name: "Locks", description: "Entretien et mise en beauté des locks." },
      { name: "Soins de perruques", description: "Entretien et rénovation de perruques." },
      { name: "Traitements capillaires", description: "Soins dédiés à la santé et à l'entretien des cheveux." },
    ],
  },
  {
    name: "Soins capillaires Mizani",
    shortName: "MIZANI",
    description: "Des rituels professionnels pour vos cheveux nappy, locks et twists.",
    image: "/images/capillaire.jpg",
    services: [
      { name: "Traitement profond Mizani", description: "Soin professionnel visant à nourrir et renforcer les cheveux." },
      { name: "Soin du cuir chevelu", description: "Entretien du cuir chevelu et des longueurs." },
      { name: "Traitement anti-casse", description: "Un soin orienté vers la réduction de la casse." },
      { name: "Soins pour cheveux nappy", description: "Hydratation, nutrition et définition adaptées aux textures bouclées." },
      { name: "Soins pour locks & twists", description: "Entretien ciblé pour nettoyer, nourrir et mettre en valeur." },
      { name: "Rénovation de perruques", description: "Remise en beauté et entretien professionnel." },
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
    image: "/images/Ampoule 120ml.jfif",
  },
  {
    name: "Produits de beauté",
    category: "Beauté",
    description: "Sélection de produits de beauté proposée par DEB BEAUTÉ SPA.",
    image: "/images/beccss-body-care-products.jfif",
  },
  {
    name: "Gammes capillaires",
    category: "Soins capillaires",
    description: "Retrouvez les gammes adaptées à l'entretien et au soin des cheveux.",
    image: "/images/capillaire.jpg",
  },
];

export const gallery = [
  { image: "/images/hero.jpg", alt: "Portrait dans une ambiance de spa" },
  { image: "/images/visage.jpg", alt: "Soin et produits pour le visage" },
  { image: "/images/mains.jpg", alt: "Manucure et soin des mains" },
  { image: "/images/regard.jpg", alt: "Accessoires de maquillage et beauté du regard" },
  { image: "/images/salon-coiffure.png", alt: "Coiffeuse réalisant des tresses dans un salon" },
  { image: "/images/capillaire.jpg", alt: "Soin pour cheveux texturés" },
];
