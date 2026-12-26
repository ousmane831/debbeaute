import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { siteConfig } from "@/data/site";
import "./globals.css";

const siteUrl = "https://debbeautespa.sn";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DEB BEAUTÉ SPA | Institut de beauté et spa à Dakar",
    template: "%s | DEB BEAUTÉ SPA",
  },
  description:
    "DEB BEAUTÉ SPA, institut de beauté à Baobab, Dakar : spa, soins du visage, onglerie, beauté du regard, coiffure, tresses et soins capillaires professionnels.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "DEB BEAUTÉ SPA | Institut de beauté et spa à Dakar",
    description:
      "Beauté, bien-être et élégance à Baobab, Dakar. Découvrez nos soins, notre univers et nos prestations.",
    siteName: "DEB BEAUTÉ SPA",
    locale: "fr_SN",
    type: "website",
    url: siteUrl,
    images: [
      {
        url: "/Logo_Deb_Beaute.png",
        width: 1840,
        height: 854,
        alt: "Logo DEB BEAUTÉ SPA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DEB BEAUTÉ SPA | Institut de beauté et spa à Dakar",
    description:
      "Beauté, bien-être et élégance à Baobab, Dakar.",
    images: ["/Logo_Deb_Beaute.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BeautySalon",
              name: "DEB BEAUTÉ SPA",
              url: siteUrl,
              description: "Institut de beauté, spa, coiffure et vente de produits cosmétiques à Dakar.",
              telephone: ["+221 77 746 97 39", "+221 77 637 30 45"],
              address: {
                "@type": "PostalAddress",
                addressLocality: "Dakar",
                addressRegion: "Dakar",
                addressCountry: "SN",
                addressNeighborhood: "Baobab",
              },
              areaServed: "Dakar",
              logo: `${siteUrl}/Logo_Deb_Beaute.png`,
              sameAs: [siteConfig.tiktok, siteConfig.instagram, siteConfig.facebook],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
