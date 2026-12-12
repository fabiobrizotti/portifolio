import React from "react";
import { portfolioData } from "@/data/portfolioData";

export const About = () => {
  const { fullBio } = portfolioData.personal;

  return (
    <section id="sobre" className="py-24 border-t border-border/60">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8">
        {/* Section label */}
        <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
          // 01. Sobre
        </h2>

        {/* Editorial paragraphs */}
        <div className="max-w-3xl space-y-5">
          <h3 className="text-sm font-medium text-foreground tracking-wide">
            Sobre mim
          </h3>
          {fullBio.map((paragraph, index) => (
            <p
              key={index}
              className="text-base text-muted-foreground leading-relaxed"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};
