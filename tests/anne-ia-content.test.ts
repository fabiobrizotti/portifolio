import assert from "node:assert/strict";
import test from "node:test";
import { portfolioData } from "../src/data/portfolioData.ts";

test("Anne IA project has enhanced technical pillars from TCC", () => {
  const anne = portfolioData.projects.find((project) => project.id === "anne-ia");
  assert.ok(anne, "Anne IA project should exist");
  assert.ok(anne.pillars, "Anne IA project should have technical pillars");

  const pillarTitles = anne.pillars.map((pillar) => pillar.title);
  assert.ok(pillarTitles.includes("Arquitetura Auto-Hospedada e Isolada"));
  assert.ok(pillarTitles.includes("Mensageria Assíncrona Industrial"));
  assert.ok(pillarTitles.includes("RAG com pgvector e Isolamento Multi-Tenant"));
  assert.ok(pillarTitles.includes("Observabilidade e Custeio por Cliente"));
  assert.ok(pillarTitles.includes("Conformidade LGPD por Projeto"));

  assert.ok(anne.impact.includes("idempotente"));
  assert.ok(anne.impact.includes("backpressure"));
  assert.ok(anne.impact.includes("Quorum"));
});

test("Desenvolvedor de Produto experience highlights match key technologies", () => {
  const devExp = portfolioData.experiences.find((experience) =>
    experience.role === "Desenvolvedor de Produto",
  );
  assert.ok(devExp, "Desenvolvedor de Produto experience should exist");

  const highlights = devExp.highlights.join(" ");
  assert.ok(highlights.includes("Docker"));
  assert.ok(highlights.includes("n8n"));
  assert.ok(highlights.includes("RabbitMQ"));
  assert.ok(highlights.includes("PostgreSQL"));
  assert.ok(highlights.includes("pgvector"));
  assert.ok(highlights.includes("LGPD"));
});
