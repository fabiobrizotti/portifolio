import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://fabiobrizotti.com.br",
      lastModified: new Date("2026-10-01"),
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: "https://fabiobrizotti.com.br/blog",
      lastModified: new Date("2026-10-01"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: "https://fabiobrizotti.com.br/blog/anne-ia",
      lastModified: new Date("2026-10-01"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://fabiobrizotti.com.br/blog/anne-ia/workflow",
      lastModified: new Date("2026-10-02"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://fabiobrizotti.com.br/privacidade",
      lastModified: new Date("2026-12-08"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://fabiobrizotti.com.br/termos",
      lastModified: new Date("2026-12-08"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://fabiobrizotti.com.br/cookies",
      lastModified: new Date("2026-12-08"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://fabiobrizotti.com.br/acessibilidade",
      lastModified: new Date("2026-12-08"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
