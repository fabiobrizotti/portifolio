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
      "Formado em desenvolvimento de software pela ETEC Dr. Nelson Alves Vianna. Sou jovem, ainda no começo da carreira, mas já atuei como aluno monitor no programa BEEM, dando suporte em laboratórios, redes e ajudando estudantes e professores a resolver problemas de TI.",
      "Em 2025, fundei a B&B Doceria com a minha namorada e gerenciei o negócio por 9 meses. Na prática, me afundei no mercado de trabalho: controle de estoque, precificação, atendimento pelo WhatsApp. Foi onde aprendi a olhar cada lugar onde passo e identificar o que pode ser melhorado, não só no negócio próprio, mas em qualquer trabalho que eu tiver.",
    ],
    email: "contato@fabiobrizotti.com.br",
    location: "Tietê/SP — Brasil",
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
      title: "Gestão de Negócios",
      skills: [
        { name: "Mapeamento de processos", level: "Especialista" },
        { name: "Identificação de gargalos", level: "Especialista" },
        { name: "Controle de estoque", level: "Avançado" },
        { name: "Precificação e markup", level: "Avançado" },
        { name: "Atendimento comercial", level: "Especialista" },
        { name: "Planejamento de produto", level: "Avançado" },
        { name: "Raciocínio lógico", level: "Especialista" },
      ],
    },
    {
      title: "Automação e IA",
      skills: [
        { name: "n8n", level: "Especialista" },
        { name: "RabbitMQ", level: "Especialista" },
        { name: "Docker e Docker Compose", level: "Especialista" },
        { name: "Redis", level: "Avançado" },
        { name: "PostgreSQL", level: "Especialista" },
        { name: "LLM", level: "Especialista" },
        { name: "IA generativa", level: "Especialista" },
        { name: "NLP", level: "Avançado" },
        { name: "RAG semântico com pgvector", level: "Especialista" },
      ],
    },
    {
      title: "Diagnóstico e Suporte",
      skills: [
        { name: "Git", level: "Avançado" },
        { name: "Diagnóstico básico de problemas de TI", level: "Avançado" },
        { name: "Suporte a usuários", level: "Especialista" },
        { name: "Windows e ambientes de desenvolvimento", level: "Avançado" },
      ],
    },
  ],

  projects: [
    {
      id: "anne-ia",
      title: "Anne IA — Plataforma de Automação Comercial no WhatsApp",
      subtitle: "Arquitetura auto-hospedada com n8n queue mode, RabbitMQ Quorum Queues, PostgreSQL/pgvector, LiteLLM gateway e painel administrativo vanilla",
      description: "Plataforma auto-hospedada que automatiza o atendimento comercial no WhatsApp, originada da dor operacional da B&B Doceria, onde o atendimento manual competia com a produção. A stack Docker auto-hospedada, isolada por Tailscale VPN, reúne cinco serviços centrais (Evolution API, n8n, RabbitMQ, Redis e PostgreSQL), com n8n em queue mode e worker dedicado, LiteLLM como gateway OpenAI-compatible e Dashboard vanilla (<30MB RAM). O RAG usa pgvector 3072-dim com índices HNSW, enquanto o isolamento multi-tenant por instance_id separa os dados de cada cliente.",
      impact: "Setup idempotente em 1 comando · RabbitMQ Quorum Queues + DLX/DLQ + backpressure (60% RAM) · n8n queue mode com SAVE_ON_SUCCESS=none · RAG pgvector HNSW 3072-dim · Conformidade LGPD por projeto: expurgo 90d conversas / 365d auditoria · CI: SAST/SCA/DAST + pentest dashboard · Custeio parcial por cliente (LiteLLM SpendLogs)",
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
          title: "Conformidade LGPD por Projeto",
          description: "Função de expurgo/retenção (90d/365d), anonimização com pgcrypto, auditoria statement-level, consentimentos no dashboard e minimização de dados — implementados como controles técnicos, não como certificação automática.",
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
      role: "Auxiliar de Almoxarifado",
      company: "Grupo Zanchetta",
      period: "Out/2026 – presente",
      description: "Atuo no almoxarifado, com foco no controle de materiais, logística interna e suporte à manutenção industrial.",
      highlights: [
        "Controle de entrada, saída e inventário de materiais e EPIs no almoxarifado.",
        "Apoio logístico à manutenção industrial.",
        "Organização de documentação.",
      ],
      techStack: ["Almoxarifado", "Logística Interna", "Controle de Materiais", "EPIs"],
    },
    {
      role: "Desenvolvedor de Produto",
      company: "Projetos Próprios",
      period: "2025 – presente",
      description: "Desenvolvo produtos de software para resolver problemas reais do dia a dia. Meu foco está no planejamento, no raciocínio lógico e na quebra de obstáculos: entender onde está o gargalo, pensar em alternativas e seguir adiante.",
      highlights: [
        "Arquitetura de microsserviços Docker Compose integrando Evolution API, n8n queue mode (worker + Redis), RabbitMQ, PostgreSQL/pgvector, LiteLLM, Langfuse, ClickHouse, PgBouncer, Dashboard vanilla",
        "Pipeline RabbitMQ 4 estágios com Quorum Queues (Raft WAL), DLX/DLQ por estágio, x-delivery-limit (2-3), backpressure vm_memory_high_watermark 60%, overflow reject-publish 10k",
        "RAG semântico multi-tenant: pgvector VECTOR(3072) + HNSW cosseno + halfvec fallback, índices B-tree (instance_id, id DESC) + GIN pg_trgm, base_conhecimento isolada por instance_id",
        "Conformidade LGPD por projeto: fn_lgpd_expurgo_retencao (90d conversas, 365d auditoria sobre criado_em), anonimização pgcrypto SHA-256, vw_clientes_mascarado, auditoria statement-level via triggers — controles técnicos implementados, não certificação automática",
        "Observabilidade: LiteLLM gateway OpenAI-compatible + Langfuse v4 (ClickHouse + MinIO) preset langfuse_otel llm_only, Dashboard SVG client-side, SpendLogs via PgBouncer transaction mode",
        "CI/CD: SAST (CodeQL), SCA (pip-audit/npm audit), DAST (OWASP ZAP), pentest dashboard (tests/pentest_dashboard.sh), idempotência SQL (tests/test_init_sql.sh)",
        "Custeio por cliente parcial: Dashboard lê LiteLLM_SpendLogs; agente n8n chama OpenRouter direto (fora do gateway) — limitação documentada no TCC",
        "Setup idempotente em 1 comando, com provisionamento reproduzível da stack Docker.",
      ],
      techStack: ["Docker", "n8n", "RabbitMQ", "PostgreSQL"],
    },
    {
      role: "Aluno Monitor (Programa BEEM)",
      company: "EE Plínio Rodrigues de Morais",
      period: "Mar/2026 – Out/2026",
      description: "Suporte na gestão de infraestrutura de TI, laboratórios de informática e orientação a alunos e professores em projetos de desenvolvimento.",
      highlights: [
        "Manutenção corretiva e preventiva de computadores e periféricos dos laboratórios escolares.",
        "Apoio na instalação e configuração de ambientes de desenvolvimento (VS Code, Docker, Node.js, Git).",
        "Suporte em redes locais e resolução de chamados de software e hardware.",
      ],
      techStack: ["Hardware", "Redes de Computadores", "Linux", "Windows", "Suporte ao Usuário"],
    },
    {
      role: "Fundador e Gestor de Operações",
      company: "B&B Doceria",
      period: "Fev/2025 – Nov/2025",
      description: "Fundação e gestão de microempresa no setor alimentício, atuando na produção, controle financeiro, atendimento comercial e mapeamento de processos.",
      highlights: [
        "Identificação do gargalo de atendimento simultâneo no WhatsApp.",
        "Estruturação de catálogo de produtos, cálculo de margem por markup e precificação dinâmica.",
        "Mapeamento completo dos processos comerciais.",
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
      description: "Mitigação de Prompt Injection por projeto (system prompts, validação de ferramentas, handoff humano) e expurgo automatizado de dados para privacidade e conformidade com a LGPD — controles técnicos, não garantia absoluta.",
    },
    {
      title: "Execução com responsabilidade",
      description: "Código limpo, testes, tipagem estrita e processos idempotentes, cada entrega é verificável e cada alteração é rastreável.",
    },
  ],
};