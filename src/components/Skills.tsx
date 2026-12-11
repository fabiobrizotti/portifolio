import { portfolioData } from "@/data/portfolioData";

export const Skills = () => {
  return (
    <section id="competencias" className="py-24">
      <div className="space-y-10">
        <div>
          <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2">
            // 04. Competências
          </h2>
          <h3 className="text-xl font-medium text-foreground tracking-tight">
            Competências técnicas
          </h3>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          {portfolioData.skills.map((category) => (
            <div
              key={category.title}
              className="border-t border-border/40 pt-6"
            >
              <h4 className="text-sm font-medium text-foreground mb-3">
                {category.title}
              </h4>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-muted border border-border/40 text-foreground"
                  >
                    {skill.name}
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
