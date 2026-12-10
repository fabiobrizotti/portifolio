import { portfolioData } from "@/data/portfolioData";

export const Experience = () => {
  return (
    <section id="experiencia" className="py-14 border-t border-border/60">
      <div className="space-y-8">
        <div>
          <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2">
            // 02. Carreira
          </h2>
          <h3 className="text-xl font-medium text-foreground tracking-tight">
            Experiência
          </h3>
        </div>

        <div className="space-y-4">
          {portfolioData.experiences.map((experience) => (
            <div
              key={`${experience.company}-${experience.period}`}
              className="p-6 rounded-xl bg-card/40 border border-border/80 transition-colors hover:border-border"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
                <div>
                  <h4 className="text-base font-medium text-foreground">
                    {experience.role}
                  </h4>
                  <p className="text-xs text-muted-foreground font-medium">
                    {experience.company}
                  </p>
                </div>
                <span className="text-xs font-mono text-muted-foreground">
                  {experience.period}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                {experience.description}
              </p>

              <ul className="mb-4 space-y-1.5">
                {experience.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-2 text-xs text-muted-foreground leading-relaxed"
                  >
                    <span aria-hidden="true" className="text-border">
                      —
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5">
                {experience.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-card/60 border border-border/40 text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
