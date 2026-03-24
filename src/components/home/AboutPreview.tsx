import { Camera, Gem, WandSparkles } from "lucide-react";

import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

const points = [
  {
    icon: Camera,
    title: "Ojo artístico + criterio comercial",
    description:
      "La web mostrará no solo el arte, sino la capacidad del fotógrafo para resolver necesidades reales de clientes.",
  },
  {
    icon: WandSparkles,
    title: "Una identidad visual consistente",
    description:
      "Tipografía, ritmo, composición y narrativa alineados para que todo se sienta como una marca y no como álbum suelto.",
  },
  {
    icon: Gem,
    title: "Percepción premium",
    description:
      "Cuando el sitio comunica nivel, el trabajo se percibe con más valor. Y sí, eso ayuda a cobrar mejor.",
  },
];

export default function AboutPreview() {
  return (
    <section className="section-padding">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionTitle
            eyebrow="Dirección de marca"
            title="El fotógrafo no necesita solo una web. Necesita presencia."
            description="La idea es convertir su portafolio en una experiencia visual que proyecte talento, orden, confianza y estilo propio."
          />

          <div className="grid gap-5">
            {points.map((point) => {
              const Icon = point.icon;

              return (
                <article key={point.title} className="glass-panel p-6">
                  <div className="flex items-start gap-4">
                    <span className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/6">
                      <Icon className="h-5 w-5 text-[#d7b572]" />
                    </span>

                    <div>
                      <h3 className="text-xl font-semibold text-white">{point.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-white/68">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
