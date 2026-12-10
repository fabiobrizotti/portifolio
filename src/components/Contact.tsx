import { Mail, Github, Linkedin, MessageSquare, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

const { email, social, availabilityStatus, name } = portfolioData.personal;

export const Contact = () => {
  return (
    <section id="contato" className="py-14 border-t border-border/60">
      <div className="space-y-8">
        <div>
          <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2">
            // 05. Conexão
          </h2>
          <h3 className="text-xl font-medium text-foreground tracking-tight">
            Contato & Redes
          </h3>
        </div>

        <div className="p-6 sm:p-8 rounded-2xl bg-card/40 border border-border/80 space-y-6">
          <p className="text-sm text-foreground leading-relaxed max-w-xl">
            Aberto para projetos de automação, sistemas com IA e qualquer conversa técnica sobre software.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <a
              href={`mailto:${email}`}
              className="flex items-center justify-between p-3.5 rounded-xl bg-card/60 border border-border/70 text-foreground hover:text-foreground hover:border-border transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-card border border-border text-muted-foreground group-hover:text-foreground">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground font-mono">Email</div>
                  <div className="text-xs font-medium text-foreground">{email}</div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
            </a>

            <a
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3.5 rounded-xl bg-card/60 border border-border/70 text-foreground hover:text-foreground hover:border-border transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-card border border-border text-muted-foreground group-hover:text-foreground">
                  <Github className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground font-mono">GitHub</div>
                  <div className="text-xs font-medium text-foreground">
                    {social.github.replace(/^https?:\/\//, "")}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
            </a>

            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3.5 rounded-xl bg-card/60 border border-border/70 text-foreground hover:text-foreground hover:border-border transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-card border border-border text-muted-foreground group-hover:text-foreground">
                  <Linkedin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground font-mono">LinkedIn</div>
                  <div className="text-xs font-medium text-foreground">{name}</div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
            </a>

            <div className="flex items-center justify-between p-3.5 rounded-xl bg-card/60 border border-border/70 text-foreground">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-card border border-border text-success">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground font-mono">Status</div>
                  <div className="text-xs font-medium text-success">{availabilityStatus}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
