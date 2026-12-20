import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DEB BEAUTÉ SPA | Institut de beauté à Dakar",
  description: "Institut de beauté à Dakar : spa, soins du visage, onglerie, beauté du regard, coiffure, tresses et soins capillaires professionnels.",
  openGraph: {
    title: "DEB BEAUTÉ SPA",
    description: "Beauté, bien-être et élégance à Baobab, Dakar.",
    type: "website",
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
              description: "Institut de beauté, spa, coiffure et vente de produits cosmétiques à Dakar.",
              telephone: ["+221 77 746 97 39", "+221 77 637 30 45"],
              address: {
                "@type": "PostalAddress",
                addressLocality: "Baobab, Dakar",
                addressCountry: "SN",
              },
              areaServed: "Dakar",
              sameAs: ["https://www.tiktok.com/@debbeaute"],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
