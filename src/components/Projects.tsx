import { ShieldCheck, Cpu, Network, Layers, ArrowUpRight, Github } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

const pillarIcons = [Layers, Network, ShieldCheck, Cpu];

const categoryLabels: Record<string, string> = {
  produto: "Produto",
  negocio: "Negócio",
  lideranca: "Liderança",
  engenharia: "Engenharia",
};

export const Projects = () => {
  return (
    <section id="projetos" className="py-14 border-t border-border/60">
      <div className="space-y-6">
        <div>
          <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2">
            // 03. Trabalho & Engenharia
          </h2>
          <h3 className="text-xl font-medium text-foreground tracking-tight">
            Projetos & Engenharia
          </h3>
        </div>

        {portfolioData.projects.map((project) => (
          <article
            key={project.id}
            className="rounded-2xl bg-card/50 border border-border/80 p-6 sm:p-8 space-y-5"
          >
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-success/10 border border-success/20 text-success">
                <span className="w-1.5 h-1.5 rounded-full bg-success" />
                <span>
                  {project.featured ? "Flagship Project" : categoryLabels[project.category]}
                </span>
              </div>
              <h4 className="text-xl font-semibold text-foreground tracking-tight">
                {project.title}
              </h4>
              <p className="text-sm text-foreground leading-relaxed">
                {project.subtitle}
              </p>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              {project.description}
            </p>

            {project.pillars && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.pillars.map((pillar, index) => {
                  const Icon = pillarIcons[index % pillarIcons.length];

                  return (
                    <div
                      key={pillar.title}
                      className="p-4 rounded-xl bg-card/60 border border-border/60 space-y-2"
                    >
                      <div className="flex items-center gap-2 text-foreground">
                        <Icon className="w-4 h-4 text-muted-foreground" />
                        <h5 className="text-xs font-semibold tracking-wide uppercase font-mono">
                          {pillar.title}
                        </h5>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            <p className="text-xs text-foreground bg-success/10 border border-success/20 rounded-lg px-3 py-2 leading-relaxed">
              {project.impact}
            </p>

            <div className="pt-2 border-t border-border/60 flex flex-wrap items-center gap-2">
              <span className="text-xs text-muted-foreground font-mono mr-1">Stack:</span>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-card/50 border border-border/50 text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            {(project.githubUrl || project.liveUrl) && (
              <div className="flex flex-wrap items-center gap-4">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    Código
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    Documentação
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};
