import { portfolioData } from "@/data/portfolioData";

const { email, social, availabilityStatus } = portfolioData.personal;

export const Contact = () => {
  return (
    <section id="contato" className="py-24">
      <div className="space-y-6">
        <div className="space-y-3">
          <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
            // 05. Contato
          </h2>

          <p className="flex items-center gap-2.5 text-sm text-muted-foreground">
            <span
              aria-hidden="true"
              className="inline-block w-2 h-2 rounded-full bg-accent"
            />
            {availabilityStatus}
          </p>

          <p className="text-lg font-medium text-foreground tracking-tight">
            Vamos construir algo juntos.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={`mailto:${email}`}
            className="text-sm font-mono text-muted-foreground hover:text-accent transition-colors"
          >
            Email
          </a>
          <a
            href={social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-mono text-muted-foreground hover:text-accent transition-colors"
          >
            GitHub
          </a>
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-mono text-muted-foreground hover:text-accent transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};
