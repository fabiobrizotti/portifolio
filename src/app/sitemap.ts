import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://fabiobrizotti.com.br",
      lastModified: "2026-12-08",
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: "https://fabiobrizotti.com.br/blog",
      lastModified: "2026-10-02",
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: "https://fabiobrizotti.com.br/blog/anne-ia",
      lastModified: "2026-10-01",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://fabiobrizotti.com.br/blog/anne-ia/workflow",
      lastModified: "2026-10-02",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://fabiobrizotti.com.br/privacidade",
      lastModified: "2026-12-08",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://fabiobrizotti.com.br/termos",
      lastModified: "2026-12-08",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://fabiobrizotti.com.br/cookies",
      lastModified: "2026-12-08",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://fabiobrizotti.com.br/acessibilidade",
      lastModified: "2026-12-08",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://fabiobrizotti.com.br/feed.xml",
      lastModified: "2026-10-02",
      changeFrequency: "weekly",
      priority: 0.5,
    },
  ];
}
