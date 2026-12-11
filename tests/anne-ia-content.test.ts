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
  assert.ok(pillarTitles.includes("Conformidade LGPD Nativa"));

  assert.ok(anne.impact.includes("idempotente"));
  assert.ok(anne.impact.includes("backpressure"));
  assert.ok(anne.impact.includes("Quorum"));
});

test("Anne IA experience highlights match TCC verification results", () => {
  const anneExp = portfolioData.experiences.find((experience) =>
    experience.company.includes("Anne IA"),
  );
  assert.ok(anneExp, "Anne IA experience should exist");

  const highlights = anneExp.highlights.join(" ");
  assert.ok(highlights.includes("idempotente"));
  assert.ok(highlights.includes("Quorum"));
  assert.ok(highlights.includes("DLX/DLQ"));
  assert.ok(highlights.includes("pgvector"));
  assert.ok(highlights.includes("LGPD"));
  assert.ok(highlights.includes("SAST"));
  assert.ok(highlights.includes("pentest"));
});
