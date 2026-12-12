#!/usr/bin/env node
// IndexNow ping script
// Uso: npm run indexnow           (lê sitemap.xml, pinga URLs)
//      npm run indexnow -- --all  (pinga todas as URLs do sitemap)
//      npm run indexnow -- --dry-run (mostra payload sem enviar)

import { readFileSync } from "fs";
import { parse } from "node-html-parser";
import { URL } from "url";

const SITE = "https://fabiobrizotti.com.br";
const KEY_FILE = "public/a2deff98f7f18c10e79a0054660de0d9.txt";
const LOCAL_SITEMAP = "http://localhost:3000/sitemap.xml";
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

function readKey() {
  return readFileSync(KEY_FILE, "utf-8").trim();
}

async function fetchSitemap() {
  const res = await fetch(LOCAL_SITEMAP);
  if (!res.ok) throw new Error("Sitemap fetch failed: " + res.status);
  const xml = await res.text();
  const root = parse(xml);
  return root.querySelectorAll("url > loc").map((el) => el.text.trim());
}

function filterModified(urls, all) {
  if (all) return urls;
  return urls; // sem estado local, pinga todas
}

async function pingIndexNow(urls, key) {
  const payload = {
    host: new URL(SITE).host,
    key,
    keyLocation: `${SITE}/${key}.txt`,
    urlList: urls,
  };

  console.log("Payload IndexNow:");
  console.log(JSON.stringify(payload, null, 2));

  const res = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  console.log("\nResposta: " + res.status + " " + res.statusText);
  console.log(text);
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const all = args.includes("--all");

  const key = readKey();
  const urls = await fetchSitemap();
  const toPing = filterModified(urls, all);

  console.log("URLs no sitemap: " + urls.length);
  console.log("URLs para pingar: " + toPing.length);

  if (dryRun) {
    console.log("\n--- DRY RUN ---");
    console.log("Payload seria:");
    console.log(JSON.stringify({
      host: new URL(SITE).host,
      key,
      keyLocation: `${SITE}/${key}.txt`,
      urlList: toPing,
    }, null, 2));
    return;
  }

  if (toPing.length === 0) {
    console.log("Nada para pingar.");
    return;
  }

  await pingIndexNow(toPing, key);
}

main().catch((err) => {
  console.error("Erro:", err.message);
  process.exit(1);
});