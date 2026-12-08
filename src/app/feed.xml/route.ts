import { posts, siteUrl } from "@/data/posts";
import { legal } from "@/data/legal";

function escapeXml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const sorted = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
const lastBuild = sorted[0]?.date ?? legal.updatedAt;

export function GET() {
  const items = sorted
    .map((post) => {
      const url = `${siteUrl}${post.slug}`;
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(`${post.date}T00:00:00-03:00`).toUTCString()}</pubDate>
      <description>${escapeXml(post.description)}</description>
${post.tags.map((tag) => `      <category>${escapeXml(tag)}</category>`).join("\n")}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(legal.site.name)} — Blog</title>
    <link>${siteUrl}/blog</link>
    <description>Notas de engenharia sobre inteligência artificial, automação no WhatsApp, n8n e IA aplicada.</description>
    <language>pt-BR</language>
    <lastBuildDate>${new Date(`${lastBuild}T00:00:00-03:00`).toUTCString()}</lastBuildDate>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
