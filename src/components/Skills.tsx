import { Server, Brain, Database, Terminal } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

const categoryIcons = [Server, Brain, Database, Terminal];

export const Skills = () => {
  return (
    <section className="py-14 border-t border-border/60">
      <div className="space-y-8">
        <div>
          <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2">
            // 04. Habilidades
          </h2>
          <h3 className="text-xl font-medium text-foreground tracking-tight">
            Competências Técnicas
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {portfolioData.skills.map((category, index) => {
            const Icon = categoryIcons[index % categoryIcons.length];

            return (
              <div
                key={category.title}
                className="p-5 rounded-xl bg-card/40 border border-border/80 space-y-3"
              >
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-muted-foreground" />
                  <h4 className="text-sm font-medium text-foreground">
                    {category.title}
                  </h4>
                  <span className="ml-auto text-[10px] font-mono text-muted-foreground">
                    {category.sectionNumber}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      title={`Nível: ${skill.level}`}
                      className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-card/60 border border-border/40 text-foreground"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
