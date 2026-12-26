export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: "Visage" | "Spa" | "Mains & Pieds" | "Cheveux" | "Bien-être";
  image: string;
  imageAlt: string;
  excerpt: string;
  relatedPrestations: { label: string; href: string }[];
  sections: ArticleSection[];
};

export const articles: Article[] = [
  {
    slug: "prendre-soin-visage-au-quotidien",
    title: "Comment prendre soin de son visage au quotidien ?",
    description:
      "Découvrez une routine visage simple pour nettoyer, protéger et nourrir la peau avec les gestes adaptés à vos besoins.",
    category: "Visage",
    image: "/images/huil_soin_visage.jfif",
    imageAlt: "Produits et soin pour le visage",
    excerpt:
      "Une routine régulière et adaptée permet de préserver le confort de la peau sans multiplier les gestes inutiles.",
    relatedPrestations: [
      { label: "Soins du visage", href: "/prestations/soins-visage" },
      { label: "Beauté du visage", href: "/prestations/beaute-entretien-visage" },
    ],
    sections: [
      {
        heading: "Commencer par comprendre les besoins de sa peau",
        paragraphs: [
          "Une bonne routine visage ne consiste pas à appliquer le plus de produits possible. Elle commence par l'observation de la peau : sensation de sécheresse, de gras, inconfort après le nettoyage ou besoin d'une attention particulière.",
          "Les besoins peuvent évoluer selon la saison, l'environnement, le maquillage et les habitudes quotidiennes. À Dakar, la chaleur peut également rendre certaines sensibilités plus visibles.",
        ],
      },
      {
        heading: "Les gestes essentiels",
        paragraphs: [
          "Une routine simple peut comprendre un nettoyage adapté, une hydratation régulière et une protection appropriée lorsque vous êtes exposée au soleil.",
        ],
        bullets: [
          "Nettoyer la peau avec douceur, sans frotter.",
          "Sécher le visage en tamponnant avec une serviette propre.",
          "Appliquer une crème adaptée à votre type de peau.",
          "Retirer le maquillage chaque soir.",
        ],
      },
      {
        heading: "Compléter la routine avec un soin professionnel",
        paragraphs: [
          "Un soin professionnel permet d'adapter les gestes à l'état de votre peau et de bénéficier d'une attention plus complète. Pour connaître les soins disponibles, vous pouvez demander conseil auprès de DEB BEAUTÉ SPA.",
        ],
      },
    ],
  },
  {
    slug: "bienfaits-soin-visage",
    title: "Pourquoi intégrer un soin du visage dans sa routine beauté ?",
    description:
      "Découvrez les rôles complémentaires d'une routine quotidienne et d'un soin professionnel du visage à Dakar.",
    category: "Visage",
    image: "/images/huil_soin_visage.jfif",
    imageAlt: "Soin professionnel du visage",
    excerpt:
      "Entretiens réguliers et soins professionnels constituent deux étapes complémentaires pour prendre soin de son visage.",
    relatedPrestations: [
      { label: "Soins du visage", href: "/prestations/soins-visage" },
      { label: "Beauté et entretien du visage", href: "/prestations/beaute-entretien-visage" },
    ],
    sections: [
      {
        heading: "Une routine quotidienne pour maintenir le confort",
        paragraphs: [
          "Les gestes effectués chaque jour jouent un rôle essentiel dans l'entretien de la peau : nettoyage, hydratation et protection permettent de maintenir une routine régulière.",
          "Cette routine doit rester simple et adaptée. Trop de produits ou des gestes agressifs peuvent alourdir le rituel sans répondre précisément aux besoins de la peau.",
        ],
      },
      {
        heading: "Le rôle d'un soin professionnel",
        paragraphs: [
          "Un soin réalisé à l'institut apporte une attention adaptée à votre visage. L'esthéticienne peut observer votre peau, choisir les gestes appropriés et vous aider à mieux organiser votre entretien.",
          "Il ne remplace pas votre routine quotidienne : il vient la compléter et peut vous aider à retrouver une approche plus régulière.",
        ],
      },
      {
        heading: "Adapter la fréquence à vos habitudes",
        paragraphs: [
          "La fréquence idéale dépend de votre peau, de votre emploi du temps et des conseils donnés lors de votre visite. N'hésitez pas à préciser vos habitudes et vos attentes lors de la prise de rendez-vous.",
        ],
      },
    ],
  },
  {
    slug: "bienfaits-hammam",
    title: "Quels sont les bienfaits du hammam ?",
    description:
      "Découvrez comment le hammam peut s'inscrire dans une parenthèse détente et préparer les gestes de soin du corps.",
    category: "Spa",
    image: "/images/spa.jpg",
    imageAlt: "Ambiance hammam et bien-être",
    excerpt:
      "Le hammam est surtout apprécié comme un rituel de chaleur et de détente, dans une expérience pensée pour ralentir.",
    relatedPrestations: [
      { label: "Hammam", href: "/prestations/hammam" },
      { label: "Spa & Bien-être", href: "/prestations/spa-bien-etre" },
    ],
    sections: [
      {
        heading: "Une parenthèse dédiée à la détente",
        paragraphs: [
          "Le hammam est associé à un environnement chaud et humide qui favorise une pause confortable loin des activités quotidiennes.",
          "Le moment peut être conçu comme un rituel complet : prendre son temps, se détendre et préparer une suite de soins adaptée.",
        ],
      },
      {
        heading: "Une préparation aux soins du corps",
        paragraphs: [
          "Dans certains rituels, la chaleur aide à créer une sensation de relâchement avant des gestes de lavage ou d'entretien du corps.",
          "La durée, le confort et les possibilités de réalisation doivent toujours être adaptés à la personne. Informez l'institut de vos préférences avant le soin.",
        ],
      },
      {
        heading: "Profiter du moment avec simplicité",
        paragraphs: [
          "Pour profiter pleinement du hammam, prévoyez du temps avant et après votre séance. Il est également utile de demander les informations pratiques disponibles auprès de DEB BEAUTÉ SPA.",
        ],
      },
    ],
  },
  {
    slug: "entretenir-mains-pieds",
    title: "Comment entretenir ses mains et ses pieds au quotidien ?",
    description:
      "Conseils pratiques pour intégrer des gestes simples d'entretien des mains, des pieds et des ongles à votre routine.",
    category: "Mains & Pieds",
    image: "/images/massage_pied.jpg",
    imageAlt: "Soin esthétique des mains",
    excerpt:
      "Des gestes réguliers peuvent aider à conserver des mains et des pieds propres, doux et bien entretenus.",
    relatedPrestations: [
      { label: "Manucure", href: "/prestations/manucure" },
      { label: "Pédicure", href: "/prestations/pedicure" },
      { label: "Onglerie", href: "/prestations/onglerie" },
    ],
    sections: [
      {
        heading: "Prendre soin de ses mains chaque jour",
        paragraphs: [
          "Les mains sont sollicitées tout au long de la journée. Un lavage doux, suivi d'une hydratation régulière, contribue à préserver leur confort.",
          "La fréquence des soins peut être ajustée selon les saisons, les activités réalisées et la sensation de la peau.",
        ],
      },
      {
        heading: "Entretenir les pieds avec douceur",
        paragraphs: [
          "Un nettoyage régulier et une attention aux zones sèches permettent d'améliorer le confort des pieds. Portez une attention particulière aux chaussures choisies et aux durées prolongées debout.",
        ],
        bullets: [
          "Sécher soigneusement les pieds après les avoir nettoyés.",
          "Hydrater les zones appropriées.",
          "Entretenir les ongles avec des outils propres.",
          "Signaler toute gêne persistante à un professionnel.",
        ],
      },
      {
        heading: "Compléter la routine avec une prestation professionnelle",
        paragraphs: [
          "Une manucure ou une pédicure permet d'entretenir les ongles et la peau avec des gestes précis. Les options disponibles peuvent être discutées directement à DEB BEAUTÉ SPA.",
        ],
      },
    ],
  },
  {
    slug: "soins-cheveux-apres-traitement",
    title: "Comment prendre soin de ses cheveux après un traitement ?",
    description:
      "Adoptez une routine douce et régulière pour préserver vos cheveux après un traitement professionnel.",
    category: "Cheveux",
    image: "/images/Hair product.jpg",
    imageAlt: "Cheveux texturés après un soin professionnel",
    excerpt:
      "Après un traitement, des gestes doux et une routine adaptée peuvent aider à préserver confort et définition.",
    relatedPrestations: [
      { label: "Traitement profond Mizani", href: "/prestations/traitement-profond-mizani" },
      { label: "Soins pour cheveux nappy", href: "/prestations/cheveux-nappy" },
      { label: "Soins pour locks & twists", href: "/prestations/locks-twists" },
    ],
    sections: [
      {
        heading: "Éviter de surcharger la routine",
        paragraphs: [
          "Après un soin professionnel, il est souvent préférable de privilégier une routine simple : démêler avec douceur, nettoyer selon vos besoins et laisser les cheveux retrouver leur confort.",
          "L'utilisation excessive de produits ou de chaleur peut compliquer l'entretien des longueurs.",
        ],
      },
      {
        heading: "Adapter les gestes à sa texture",
        paragraphs: [
          "Les cheveux bouclés, frisés, nappy, sous forme de locks ou de twists peuvent nécessiter des gestes différents. Il est utile de prendre en compte les besoins de votre texture et de votre coiffure.",
        ],
        bullets: [
          "Démêler avec des gestes doux.",
          "Préférer des accessoires adaptés.",
          "Limiter les manipulations inutiles.",
          "Demander conseil pour l'hydratation et le nettoyage.",
        ],
      },
      {
        heading: "Observer les effets du soin",
        paragraphs: [
          "Prenez le temps d'observer le confort du cuir chevelu et des longueurs. Toute gêne persistante ou tout besoin particulier doit être discuté directement avec le professionnel.",
        ],
      },
    ],
  },
  {
    slug: "choisir-routine-beaute",
    title: "Comment choisir une routine beauté adaptée à ses besoins ?",
    description:
      "Apprenez à organiser une routine beauté simple en tenant compte de votre visage, de vos cheveux et de vos habitudes.",
    category: "Bien-être",
    image: "/images/spa.jpg",
    imageAlt: "Ambiance de spa avec serviettes, pierres et bougies",
    excerpt:
      "Une routine efficace ne doit pas être la plus longue : elle doit être régulière, cohérente et adaptée à vos besoins.",
    relatedPrestations: [
      { label: "Toutes les prestations", href: "/prestations" },
      { label: "Soins du visage", href: "/prestations/soins-visage" },
      { label: "Coiffure & Cheveux", href: "/prestations/coiffure" },
    ],
    sections: [
      {
        heading: "Identifier vos priorités",
        paragraphs: [
          "Avant d'ajouter des soins à votre routine, identifiez ce dont vous avez réellement besoin : entretien du visage, coiffure, mains, pieds ou moments de détente.",
          "Cette liste de priorités permet d'éviter les gestes inutiles et de mieux organiser les séances professionnelles.",
        ],
      },
      {
        heading: "Construire une organisation réaliste",
        paragraphs: [
          "Une routine adaptée doit tenir dans votre emploi du temps. Préférez quelques gestes réguliers à une longue liste difficile à maintenir.",
        ],
        bullets: [
          "Garder les gestes essentiels chaque jour.",
          "Planifier les soins professionnels selon vos besoins.",
          "Éviter d'accumuler plusieurs produits sans objectif.",
          "Demander conseil lorsque les besoins évoluent.",
        ],
      },
      {
        heading: "Demander conseil à l'institut",
        paragraphs: [
          "DEB BEAUTÉ SPA peut vous aider à identifier les prestations disponibles pour vos cheveux, votre visage, vos mains, vos pieds ou votre moment de détente.",
          "Votre routine peut ainsi être organisée autour de vos habitudes et des prestations réellement proposées à Dakar.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string) {
  return articles.find((article) => article.slug === slug);
}
