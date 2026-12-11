import { portfolioData } from "@/data/portfolioData";

const { name, availabilityStatus, social } = portfolioData.personal;

export const Hero = () => {
  return (
    <section className="pt-32 pb-24">
      <div className="space-y-8">
        <div className="space-y-5">
          {/* Eyebrow */}
          <p className="text-sm text-muted-foreground">
            Desenvolvedor autônomo · Tietê, SP
          </p>

          {/* Main title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-foreground">
            {name}
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl">
            Desenvolvo sistemas backend, automações e aplicações com IA focadas
            em problemas reais de operação.
          </p>
        </div>

        {/* CTAs */}
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projetos"
              className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-lg px-5 py-2.5 text-sm font-medium"
            >
              Ver projetos
            </a>
            <a
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-border hover:bg-muted rounded-lg px-5 py-2.5 text-sm font-medium text-foreground"
            >
              GitHub
            </a>
          </div>

          {/* Availability */}
          <p className="mt-5 inline-flex items-center gap-2 text-xs text-muted-foreground">
            <span
              aria-hidden="true"
              className="inline-block w-1.5 h-1.5 rounded-full bg-accent"
            />
            {availabilityStatus}
          </p>
        </div>
      </div>
    </section>
  );
};
