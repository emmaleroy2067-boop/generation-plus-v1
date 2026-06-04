import { MetadataRoute } from "next";
import { articlesMock, activitesMock } from "@/lib/mock-data";
import { rubriquesListe } from "@/lib/design-system";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://les-belles-annees.fr";

export default function sitemap(): MetadataRoute.Sitemap {
  const pagesStatiques: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${siteUrl}/blog`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/activites`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/a-propos`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  ];

  const pagesRubriques: MetadataRoute.Sitemap = rubriquesListe.map((r) => ({
    url: `${siteUrl}/${r.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const pagesArticles: MetadataRoute.Sitemap = articlesMock.map((a) => ({
    url: `${siteUrl}/blog/${a.slug.current}`,
    lastModified: new Date(a.datePublication),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const pagesActivites: MetadataRoute.Sitemap = activitesMock.map((a) => ({
    url: `${siteUrl}/activites/${a.slug.current}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...pagesStatiques, ...pagesRubriques, ...pagesArticles, ...pagesActivites];
}
