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
    domain: "fabiobrizotti.com.br",
    url: "https://fabiobrizotti.com.br",
  },
  updatedAt: "2026-12-08",
  version: "1.0",
};
