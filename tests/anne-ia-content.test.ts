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

test("Grupo Zanchetta Jovem Aprendiz experience is present with ERP Sankhya details", () => {
  const exp = portfolioData.experiences.find(
    (experience) => experience.company === "Grupo Zanchetta",
  );
  assert.ok(exp, "Grupo Zanchetta experience should exist");
  assert.strictEqual(
    exp.role,
    "Jovem Aprendiz — Almoxarifado e Controle de Materiais",
  );
  assert.strictEqual(exp.period, "Out/2026 – momento");
  assert.ok(exp.description.includes("Sankhya"));
  assert.ok(exp.description.includes("R$ 1 milhão"));
  const highlights = exp.highlights.join(" ");
  assert.ok(highlights.includes("Sankhya"));
  assert.ok(highlights.includes("R$ 1 milhão"));
  assert.ok(exp.techStack.includes("Sankhya"));
  assert.ok(exp.techStack.includes("ERP"));
  assert.ok(exp.techStack.includes("Rastreabilidade de Ativos"));
});

test("Aluno Monitor BEEM experience is present with Secretaria da Educação details", () => {
  const exp = portfolioData.experiences.find(
    (experience) =>
      experience.company === "Secretaria da Educação do Estado de São Paulo",
  );
  assert.ok(exp, "Aluno Monitor BEEM experience should exist");
  assert.strictEqual(exp.role, "Aluno Monitor (Programa BEEM)");
  assert.strictEqual(exp.period, "Mar/2026 – Out/2026");
  assert.ok(exp.description.includes("BEEM"));
  assert.ok(exp.description.includes("matemática"));
  const highlights = exp.highlights.join(" ");
  assert.ok(highlights.includes("matemática"));
  assert.ok(highlights.includes("BEEM"));
  assert.ok(exp.techStack.includes("Matemática"));
  assert.ok(exp.techStack.includes("Tecnologia Educacional"));
});
