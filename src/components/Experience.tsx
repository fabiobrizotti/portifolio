import { portfolioData } from "../data/portfolioData";
import { cn } from "../lib/utils";

export const Experience = () => {
  const experiences = portfolioData.experiences;

  return (
    <section id="experiencia" className="py-24">
      <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
        // 02. Experiência
      </h2>

      <div className="relative mt-12">
        {/* Thin vertical timeline line */}
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-px bg-border"
        />

        <ol className="space-y-10">
          {experiences.map((experience, index) => (
            <li
              key={`${experience.company}-${experience.period}`}
              className="relative pl-8"
            >
              {/* Timeline marker — accent for the most recent entry */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-[5.5px] top-1.5 h-3 w-3 rounded-full border",
                  index === 0
                    ? "border-accent bg-accent"
                    : "border-border bg-background"
                )}
              />

              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-base font-medium text-foreground">
                  {experience.role}
                </h3>
                <span className="text-sm font-mono text-muted-foreground">
                  {experience.period}
                </span>
              </div>

              <p className="text-sm text-muted-foreground">
                {experience.company}
              </p>

              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {experience.description}
              </p>

              <ul className="mt-3 space-y-1.5">
                {experience.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-2 text-sm text-muted-foreground leading-relaxed"
                  >
                    <span aria-hidden="true">&ndash;</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {experience.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-border/40 bg-muted px-2 py-0.5 font-mono text-[11px] text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
