export interface ProjectPillar {
  title: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  impact: string;
  tags: string[];
  pillars?: ProjectPillar[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  category: "produto" | "negocio" | "lideranca" | "engenharia";
}

export interface SkillCategory {
  title: string;
  skills: {
    name: string;
    level: "Avançado" | "Especialista" | "Proficiente";
  }[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
  techStack: string[];
}

export interface Metric {
  label: string;
  value: string;
  description: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    fullName: string;
    domain: string;
    role: string;
    headline: string;
    availabilityStatus: string;
    shortBio: string;
    fullBio: string[];
    email: string;
    location: string;
    academic: {
      technical: string;
      school: string;
      highSchool: string;
      leadershipRole: string;
    };
    social: {
      github: string;
      linkedin: string;
      anneIaRepo: string;
    };
    cvUrl: string;
  };
  metrics: Metric[];
  skills: SkillCategory[];
  projects: Project[];
  experiences: Experience[];
  coreValues: {
    title: string;
    description: string;
  }[];
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Fabio Brizotti",
    fullName: "Fabio Luis Brizotti Filho",
    domain: "fabiobrizotti.com.br",
    role: "Desenvolvedor Autônomo",
    headline: "Sistemas web, automações e integrações de IA focados na operação real de empresas.",
    availabilityStatus: "Disponível para projetos",
    shortBio: "Desenvolvedor formado pela ETEC, fundador da B&B Doceria e criador da Anne IA, plataforma para automação de atendimento no WhatsApp.",
    fullBio: [
      "Sou Técnico em Desenvolvimento de Sistemas formado pela ETEC Dr. Nelson Alves Vianna (Tietê - SP), com Ensino Médio na EE Plínio Rodrigues de Morais. Atuei como Aluno Monitor no programa BEEM, prestando suporte técnico em laboratórios, redes e orientando estudantes e professores na resolução de problemas de TI.",
      "Em 2025, fundei a B&B Doceria e a gerenciei durante 9 meses. Nessa vivência prática, controlando estoque, calculando marcação de preços e atendendo clientes pelo WhatsApp, identifiquei um gargalo operacional crítico: o tempo gasto com atendimento manual competia diretamente com a produção.",
      "A partir desse diagnóstico, projetei e desenvolvi a Anne IA: uma arquitetura completa de microsserviços em Docker, integrando n8n, RabbitMQ, Redis, PostgreSQL com pgvector e Gemini. A solução eliminou o gargalo de atendimento com mensageria assíncrona, inteligência multimodal e conformidade com a LGPD.",
    ],
    email: "contato@fabiobrizotti.com.br",
    location: "Tietê, SP",
    academic: {
      technical: "Técnico em Desenvolvimento de Sistemas",
      school: "ETEC Dr. Nelson Alves Vianna (Tietê - SP)",
      highSchool: "EE Plínio Rodrigues de Morais",
      leadershipRole: "Aluno Monitor, Programa BEEM",
    },
    social: {
      github: "https://github.com/fabiobrizotti",
      linkedin: "https://linkedin.com/in/fabiobrizotti",
      anneIaRepo: "https://github.com/fabiobrizotti/Anne-IA",
    },
    cvUrl: "#",
  },

  metrics: [
    {
      label: "Empreendimento Fundado",
      value: "B&B Doceria",
      description: "9 meses de operação, gestão e mapeamento de processos",
    },
    {
      label: "Produto de Software",
      value: "Anne IA",
      description: "Plataforma de automação comercial com IA multimodal",
    },
    {
      label: "Formação Técnica",
      value: "ETEC Tietê",
      description: "Desenvolvimento de Sistemas · Dr. Nelson Alves Vianna",
    },
    {
      label: "Liderança & Suporte",
      value: "Monitor BEEM",
      description: "Suporte de TI, redes e orientação a alunos e professores",
    },
  ],

  skills: [
    {
      title: "Gestão de Negócios & Produto",
      skills: [
        { name: "Mapeamento de Processos & Identificação de Gargalos", level: "Especialista" },
        { name: "Controle de Estoque, Markup & Precificação", level: "Avançado" },
        { name: "Atendimento Comercial & Relacionamento com Clientes", level: "Especialista" },
        { name: "Planejamento de Produto & Validação de Mercado", level: "Avançado" },
      ],
    },
    {
      title: "Automação Inteligente & IA Aplicada",
      skills: [
        { name: "n8n Self-Hosted · Workflows Agênticos & LangChain", level: "Especialista" },
        { name: "Google Gemini Multimodal (Áudio, Imagem e Texto)", level: "Especialista" },
        { name: "RAG Semântico & Embeddings (pgvector)", level: "Especialista" },
        { name: "Guardrails de Segurança XML (OWASP)", level: "Especialista" },
        { name: "UX Conversacional & Presença Humanizada", level: "Especialista" },
      ],
    },
    {
      title: "Engenharia de Software & Arquitetura",
      skills: [
        { name: "Docker & Docker Compose (Provisão Zero-Touch)", level: "Especialista" },
        { name: "RabbitMQ (Filas Quorum, Policies & AMQP)", level: "Especialista" },
        { name: "Redis (Rate Limiting, Cache & Debouncing)", level: "Especialista" },
        { name: "PostgreSQL (Relacional, JSONB & pgvector)", level: "Especialista" },
        { name: "JavaScript / TypeScript & Node.js", level: "Avançado" },
        { name: "Next.js 15 & React (App Router, Tailwind CSS)", level: "Avançado" },
      ],
    },
    {
      title: "Liderança, Redes & Infraestrutura",
      skills: [
        { name: "Suporte Técnico de TI & Diagnóstico de Hardware", level: "Especialista" },
        { name: "Redes de Computadores & Cabeamento Estruturado", level: "Avançado" },
        { name: "Linux, Windows & Ambientes de Desenvolvimento", level: "Avançado" },
        { name: "Git & GitHub Actions (CI/CD)", level: "Avançado" },
        { name: "Orientação Técnica a Alunos e Professores", level: "Especialista" },
      ],
    },
  ],

  projects: [
    {
      id: "anne-ia",
      title: "Anne IA — Plataforma de Automação Comercial no WhatsApp",
      subtitle: "Arquitetura auto-hospedada com n8n queue mode, RabbitMQ Quorum Queues, PostgreSQL/pgvector, LiteLLM gateway e painel administrativo vanilla",
      description: "Plataforma auto-hospedada que automatiza o atendimento comercial no WhatsApp, originada da dor operacional da B&B Doceria, onde o atendimento manual competia com a produção. A stack Docker auto-hospedada, isolada por Tailscale VPN, reúne cinco serviços centrais (Evolution API, n8n, RabbitMQ, Redis e PostgreSQL), com n8n em queue mode e worker dedicado, LiteLLM como gateway OpenAI-compatible e Dashboard vanilla (<30MB RAM). O RAG usa pgvector 3072-dim com índices HNSW, enquanto o isolamento multi-tenant por instance_id separa os dados de cada cliente.",
      impact: "Setup idempotente em 1 comando · RabbitMQ Quorum Queues + DLX/DLQ + backpressure (60% RAM) · n8n queue mode com SAVE_ON_SUCCESS=none · RAG pgvector HNSW 3072-dim · LGPD: expurgo 90d conversas / 365d auditoria · CI: SAST/SCA/DAST + pentest dashboard · Custeio parcial por cliente (LiteLLM SpendLogs)",
      tags: [
        "Docker",
        "n8n",
        "RabbitMQ",
        "Redis",
        "PostgreSQL",
        "pgvector",
        "Gemini",
        "LGPD",
        "Tailscale",
        "LiteLLM",
        "Langfuse",
        "PgBouncer",
        "ClickHouse",
        "HNSW",
        "Quorum Queues",
        "DLX/DLQ",
        "SAST",
        "SCA",
        "DAST",
      ],
      pillars: [
        {
          title: "Arquitetura Auto-Hospedada e Isolada",
          description: "Docker Compose + Tailscale VPN, zero portas públicas e bind em 127.0.0.1.",
        },
        {
          title: "Mensageria Assíncrona Industrial",
          description: "Pipeline RabbitMQ de 4 estágios (inbound, AI process, outbound e FinOps), com Quorum Queues, DLX/DLQ, x-delivery-limit e backpressure.",
        },
        {
          title: "RAG com pgvector e Isolamento Multi-Tenant",
          description: "base_conhecimento com VECTOR(3072), HNSW cosseno e halfvec fallback, índices B-tree compostos + GIN pg_trgm e isolamento por instance_id.",
        },
        {
          title: "Observabilidade e Custeio por Cliente",
          description: "LiteLLM gateway + Langfuse OTel (llm_only), Dashboard com gráficos SVG client-side, leitura de SpendLogs via PgBouncer e fail-closed financeiro.",
        },
        {
          title: "Conformidade LGPD Nativa",
          description: "fn_lgpd_expurgo_retencao (90d/365d), anonimização com pgcrypto, auditoria statement-level, consentimentos no dashboard e minimização de dados.",
        },
      ],
      githubUrl: "https://github.com/fabiobrizotti/Anne-IA",
      liveUrl: "https://github.com/fabiobrizotti/Anne-IA#readme",
      featured: true,
      category: "produto",
    },
    {
      id: "n8n-sanitizer",
      title: "Motor de Importação & Sanitização Idempotente",
      subtitle: "Componente técnico para bootstrap limpo de workflows em n8n",
      description: "Ferramenta em Node.js desenvolvida para o bootstrap da Anne IA. Remove dados residuais de instâncias de origem, força estado inativo e importa workflows no database.sqlite sem conflito de migrations, garantindo idempotência total.",
      impact: "100% idempotente · Zero conflitos de migration · Execução isolada via container one-shot",
      tags: ["Node.js", "SQLite", "Docker", "n8n API", "Idempotência"],
      githubUrl: "https://github.com/fabiobrizotti/Anne-IA",
      featured: false,
      category: "engenharia",
    },
  ],

  experiences: [
    {
      role: "Auxiliar de Almoxarifado & Projetos de Engenharia",
      company: "Grupo Zanchetta",
      period: "Out/2026 até o momento",
      description: "Atuação no almoxarifado e suporte a projetos de engenharia, com foco em controle de materiais, logística interna e apoio técnico a obras e manutenção industrial.",
      highlights: [
        "Controle de entrada, saída e inventário de materiais e EPIs no almoxarifado.",
        "Apoio logístico a projetos de engenharia civil e manutenção industrial.",
        "Organização de documentação técnica e requisições de compra.",
      ],
      techStack: ["Almoxarifado", "Logística Interna", "Projetos de Engenharia", "Controle de Materiais", "EPIs"],
    },
    {
      role: "Criador & Desenvolvedor de Produto",
      company: "Projeto Anne IA (Repositório Aberto)",
      period: "2025, Presente",
      description: "Concepção, arquitetura e desenvolvimento da plataforma Anne IA, transformando uma dor operacional real em um produto de software completo com microsserviços, IA multimodal e conformidade regulatória.",
      highlights: [
        "Arquitetura de microsserviços Docker Compose integrando Evolution API, n8n queue mode (worker + Redis), RabbitMQ, PostgreSQL/pgvector, LiteLLM, Langfuse, ClickHouse, PgBouncer, Dashboard vanilla",
        "Pipeline RabbitMQ 4 estágios com Quorum Queues (Raft WAL), DLX/DLQ por estágio, x-delivery-limit (2-3), backpressure vm_memory_high_watermark 60%, overflow reject-publish 10k",
        "RAG semântico multi-tenant: pgvector VECTOR(3072) + HNSW cosseno + halfvec fallback, índices B-tree (instance_id, id DESC) + GIN pg_trgm, base_conhecimento isolada por instance_id",
        "LGPD nativa: fn_lgpd_expurgo_retencao (90d conversas, 365d auditoria sobre criado_em), anonimização pgcrypto SHA-256, vw_clientes_mascarado, auditoria statement-level via triggers",
        "Observabilidade: LiteLLM gateway OpenAI-compatible + Langfuse v4 (ClickHouse + MinIO) preset langfuse_otel llm_only, Dashboard SVG client-side, SpendLogs via PgBouncer transaction mode",
        "CI/CD: SAST (CodeQL), SCA (pip-audit/npm audit), DAST (OWASP ZAP), pentest dashboard (tests/pentest_dashboard.sh), idempotência SQL (tests/test_init_sql.sh)",
        "Custeio por cliente parcial: Dashboard lê LiteLLM_SpendLogs; agente n8n chama OpenRouter direto (fora do gateway) — limitação documentada no TCC",
        "Setup idempotente em 1 comando, com provisionamento reproduzível da stack Docker.",
      ],
      techStack: ["Docker", "n8n", "RabbitMQ", "Redis", "PostgreSQL", "pgvector", "Gemini", "LangChain"],
    },
    {
      role: "Aluno Monitor Técnico (Programa BEEM)",
      company: "ETEC Dr. Nelson Alves Vianna & EE Plínio Rodrigues de Morais",
      period: "2026 (até out/2026)",
      description: "Liderança e suporte técnico na gestão de infraestrutura de TI, laboratórios de informática e orientação a alunos e docentes em projetos de desenvolvimento.",
      highlights: [
        "Manutenção corretiva e preventiva de computadores e periféricos dos laboratórios escolares.",
        "Apoio técnico na instalação e configuração de ambientes de desenvolvimento (VS Code, Docker, Node.js, Git).",
        "Suporte em configurações de redes locais e resolução de chamados de software e hardware.",
      ],
      techStack: ["Hardware", "Redes de Computadores", "Linux", "Windows", "Suporte ao Usuário"],
    },
    {
      role: "Fundador & Gestor de Operações",
      company: "B&B Doceria",
      period: "2025 (9 meses)",
      description: "Fundação e gestão de microempresa no setor alimentício, atuando diretamente na produção, controle financeiro, atendimento comercial e mapeamento de processos.",
      highlights: [
        "Identificação do gargalo de atendimento simultâneo no WhatsApp, que originou os requisitos de engenharia da Anne IA.",
        "Estruturação de catálogo de produtos, cálculo de margem por markup e sistema de precificação dinâmica.",
        "Mapeamento completo dos processos comerciais que fundamentaram as regras de negócio do agente de estoque e da calculadora de pedidos da Anne IA.",
      ],
      techStack: ["Gestão de Negócios", "Atendimento Comercial", "Controle de Estoque", "Mapeamento de Requisitos"],
    },
  ],

  coreValues: [
    {
      title: "Resolver problemas reais",
      description: "Toda tecnologia que construo nasce de uma dor legítima de negócios, vivenciada na prática, não em exercícios teóricos.",
    },
    {
      title: "Autonomia e eficiência",
      description: "Soluções auto-hospedadas, infraestrutura como código e provisão Zero-Touch para entregar velocidade sem depender de fornecedores caros.",
    },
    {
      title: "Segurança e conformidade",
      description: "Blindagem semântica contra ataques de Prompt Injection e descarte automatizado de dados para privacidade e conformidade com a LGPD.",
    },
    {
      title: "Execução com responsabilidade",
      description: "Código limpo, testes, tipagem estrita e processos idempotentes, cada entrega é verificável e cada alteração é rastreável.",
    },
  ],
};