import { portfolioData } from "@/data/portfolioData";
import { DotMatrixCanvas } from "@/components/ui/dot-matrix-canvas";
import { ScrambleText } from "@/components/ui/scramble-text";

const { name, role, fullBio } = portfolioData.personal;

export const Hero = () => {
  return (
    <section className="pt-24 pb-16 lg:pt-32 lg:pb-24">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex flex-col lg:grid lg:grid-cols-[1fr_340px] lg:gap-12 lg:items-center gap-10">
          {/* ── ESQUERDA: Sobre (desktop order-1, mobile order-2) ── */}
          <div
            id="sobre"
            className="order-2 lg:order-1 w-full max-w-2xl space-y-6"
          >
            {/* Label de seção */}
            <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              <ScrambleText>// 01. SOBRE</ScrambleText>
            </h2>

            {/* Conteúdo editorial */}
            <div className="space-y-5">
              {fullBio.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base text-muted-foreground leading-relaxed"
                >
                  <ScrambleText
                    multiline
                    speed={0.5}
                    step={4}
                    scramble={4}
                    seed={2}
                  >
                    {paragraph}
                  </ScrambleText>
                </p>
              ))}
            </div>
          </div>

          {/* ── DIREITA: Crachá (desktop order-2, mobile order-1) ── */}
          <div className="order-1 lg:order-2 w-full mx-auto lg:ml-auto lg:mr-0">
            <div className="border border-border bg-card rounded-sm overflow-hidden w-full max-w-[320px] sm:max-w-[340px]">
              {/* Topo: DotMatrixCanvas com pequeno respiro de moldura */}
              <div className="p-2 bg-card">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <DotMatrixCanvas
                    src="/images/profile.webp"
                    alt="Retrato de Fábio Brizotti em estilo dot matrix"
                    cellSize={6}
                    gap={15}
                    contrast={1.15}
                    className="h-full w-full"
                  />
                </div>
              </div>

              {/* Base: Faixa de identificação contrastada */}
              <div className="bg-background border-t border-border px-4 py-5 text-center space-y-1">
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                  <ScrambleText>{name}</ScrambleText>
                </h1>
                <p className="text-sm text-muted-foreground"><ScrambleText>{role}</ScrambleText></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};