import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { categories } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const prestationRoutes = [
    ...categories.map((category) => ({
      url: `https://debbeautespa.sn/prestations/${category.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...categories.flatMap((category) =>
      category.services.map((service) => ({
        url: `https://debbeautespa.sn/prestations/${service.slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    ),
  ];

  return [
    {
      url: "https://debbeautespa.sn",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://debbeautespa.sn/prestations",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://debbeautespa.sn/contact",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://debbeautespa.sn/conseils",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...articles.map((article) => ({
      url: `https://debbeautespa.sn/conseils/${article.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...prestationRoutes,
  ];
}
