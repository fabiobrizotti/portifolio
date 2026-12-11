import { portfolioData, type Project } from "../data/portfolioData";

const categoryLabels: Record<Project["category"], string> = {
  produto: "Produto",
  negocio: "Negócio",
  lideranca: "Liderança",
  engenharia: "Engenharia",
};

const tagClassName =
  "px-2 py-0.5 rounded text-[11px] font-mono bg-muted border border-border/40 text-foreground";

const projectLinkClassName =
  "rounded-sm text-sm font-mono text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const FeaturedProjectCard = ({ project }: { project: Project }) => {
  return (
    <article className="space-y-5 rounded-2xl border border-border bg-card/40 p-6 sm:p-8">
      {/* Reserved space for a future architecture diagram / screenshot */}
      <div
        aria-hidden="true"
        className="aspect-video w-full rounded-xl border border-border/40 bg-muted"
      />

      <div className="space-y-2">
        <span className="inline-flex items-center rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
          Projeto principal
        </span>
        <h4 className="text-xl font-semibold tracking-tight text-foreground">
          {project.title}
        </h4>
        <p className="text-sm text-muted-foreground">{project.subtitle}</p>
      </div>

      <p className="text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className={tagClassName}>
            {tag}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={projectLinkClassName}
          >
            Código
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={projectLinkClassName}
          >
            Documentação
          </a>
        )}
      </div>
    </article>
  );
};

const StandardProjectCard = ({ project }: { project: Project }) => {
  return (
    <article className="space-y-4 rounded-xl border border-border bg-card/40 p-6">
      <div className="space-y-2">
        <span className="inline-flex items-center rounded-full border border-border/40 bg-muted px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
          {categoryLabels[project.category]}
        </span>
        <h4 className="text-lg font-semibold tracking-tight text-foreground">
          {project.title}
        </h4>
        <p className="text-sm text-muted-foreground">{project.subtitle}</p>
      </div>

      <p className="text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className={tagClassName}>
            {tag}
          </span>
        ))}
      </div>

      {project.githubUrl && (
        <div className="flex flex-wrap items-center">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={projectLinkClassName}
          >
            Código
          </a>
        </div>
      )}
    </article>
  );
};

export const Projects = () => {
  return (
    <section id="projetos" className="py-24">
      <div className="space-y-8">
        <div>
          <h2 className="mb-2 text-xs font-mono uppercase tracking-wider text-muted-foreground">
            // 03. Projetos
          </h2>
          <h3 className="text-xl font-medium tracking-tight text-foreground">
            Projetos
          </h3>
        </div>

        <div className="space-y-6">
          {portfolioData.projects.map((project) =>
            project.featured ? (
              <FeaturedProjectCard key={project.id} project={project} />
            ) : (
              <StandardProjectCard key={project.id} project={project} />
            ),
          )}
        </div>
      </div>
    </section>
  );
};
