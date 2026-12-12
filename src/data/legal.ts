import { SITE_HOST, SITE_URL } from "./site";

export interface LegalConfig {
  controller: { name: string; type: string; location: string; email: string };
  site: { name: string; domain: string; url: string };
  updatedAt: string;
  version: string;
}

export const legal: LegalConfig = {
  controller: {
    name: "Fabio Luis Brizotti Filho",
    type: "pessoa física",
    location: "Tietê/SP — Brasil",
    email: "contato@fabiobrizotti.com.br",
  },
  site: {
    name: "Fabio Brizotti",
    domain: SITE_HOST,
    url: SITE_URL,
  },
  updatedAt: "2026-12-08",
  version: "1.0",
};
