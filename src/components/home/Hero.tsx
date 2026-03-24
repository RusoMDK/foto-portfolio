import { ArrowRight, Sparkles } from "lucide-react";

import Container from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { heroStats } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="section-padding pt-16 md:pt-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white/65">
              <Sparkles className="h-3.5 w-3.5 text-[#d7b572]" />
              Portafolio premium para fotografía con intención
            </div>

            <h1 className="mt-7 max-w-4xl font-display text-5xl leading-none font-semibold text-white md:text-7xl">
              Convierte fotos buenas en una{" "}
              <span className="text-gradient">marca visual inolvidable</span>.
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/72 md:text-xl">
              Un sitio pensado para que el trabajo del fotógrafo no solo se vea bonito,
              sino que inspire confianza, atraiga clientes y proyecte un nivel serio.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/portfolio" size="lg">
                Ver portfolio
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <Button href="/contact" variant="secondary" size="lg">
                Hablemos del proyecto
              </Button>
            </div>

            <div className="mt-12 grid max-w-2xl gap-4 sm:grid-cols-3">
              {heroStats.map((stat) => (
                <div key={stat.label} className="glass-panel p-5">
                  <p className="text-2xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-1 text-sm text-white/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="glass-panel relative overflow-hidden p-4">
              <div className="aspect-[4/5] rounded-[24px] border border-white/10 bg-[linear-gradient(160deg,rgba(215,181,114,0.35),rgba(255,255,255,0.05),rgba(120,96,196,0.35))] p-6">
                <div className="flex h-full flex-col justify-between rounded-[20px] border border-white/10 bg-black/25 p-6">
                  <div>
                    <p className="section-eyebrow">Featured visual concept</p>
                    <h3 className="font-display text-4xl text-white">
                      Editorial. Documental. Comercial.
                    </h3>
                  </div>

                  <div className="space-y-3">
                    <div className="rounded-2xl border border-white/10 bg-white/6 p-4 text-sm text-white/75">
                      Cada serie puede sentirse como una historia completa, no como una galería suelta.
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/6 p-4 text-sm text-white/75">
                      El sitio será la vitrina premium del arte, el estilo y la propuesta del fotógrafo.
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -right-6 -bottom-6 hidden w-56 rounded-[24px] border border-white/10 bg-black/50 p-5 shadow-2xl backdrop-blur-xl md:block">
                <p className="text-xs uppercase tracking-[0.3em] text-white/45">
                  Estilo visual
                </p>
                <p className="mt-2 font-display text-2xl text-white">
                  Cinemático, limpio y editorial
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
