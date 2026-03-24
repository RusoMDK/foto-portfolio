import type { Metadata } from "next";

import ServicesList from "@/components/services/ServicesList";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { createPageTitle } from "@/lib/metadata";

export const metadata: Metadata = {
  title: createPageTitle("Servicios"),
};

const process = [
  "Brief y mood visual",
  "Planificación de locación, luz y estilo",
  "Sesión o cobertura",
  "Selección y edición curada",
  "Entrega lista para web, redes o impresión",
];

export default function ServicesPage() {
  return (
    <section className="section-padding pt-16 md:pt-20">
      <Container>
        <SectionTitle
          eyebrow="Servicios"
          title="Una oferta visual clara también vende mejor"
          description="En esta sección el cliente entiende qué se ofrece, cómo se trabaja y por qué la experiencia vale la pena."
        />

        <div className="mt-12">
          <ServicesList />
        </div>

        <div className="mt-12 glass-panel p-6 md:p-8">
          <p className="section-eyebrow">Proceso de trabajo</p>
          <div className="grid gap-4 md:grid-cols-5">
            {process.map((step, index) => (
              <div key={step} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.25em] text-white/40">
                  Paso {index + 1}
                </p>
                <p className="mt-3 text-sm text-white/75">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
