import { SITE_URL } from "./site";

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO date (YYYY-MM-DD)
  tags: string[];
}

export const siteUrl = SITE_URL;

export const posts: PostMeta[] = [
  {
    slug: "/blog/anne-ia",
    title: "Anne IA: o fim do vácuo no WhatsApp",
    description:
      "Como a Anne IA atende no WhatsApp com inteligência artificial: entende texto e áudio, consulta estoque e preço na fonte, e passa para humano quando precisa.",
    date: "2026-10-01",
    tags: ["inteligência artificial", "WhatsApp", "automação", "n8n"],
  },
  {
    slug: "/blog/anne-ia/workflow",
    title: "Como a Anne organiza seu WhatsApp",
    description:
      "O passo a passo de como a Anne recebe, organiza e responde cada mensagem do seu WhatsApp — sem travar a loja nos momentos de pico.",
    date: "2026-10-02",
    tags: ["WhatsApp", "automação", "atendimento"],
  },
];
