// src/app/(site)/cumpleanos/page.tsx

import { Metadata } from "next";
import CumpleanosHero from "@/components/cumpleanos/CumpleanosHero";
import CumpleanosStory from "@/components/cumpleanos/CumpleanosStory";
import CumpleanosBento from "@/components/cumpleanos/CumpleanosBento";
import CumpleanosExperience from "@/components/cumpleanos/CumpleanosExperience";

// Componentes compartidos
import TestimonialsSection from "@/components/shared/TestimonialsSection";
import CTASection from "@/components/shared/CTASection";

export const metadata: Metadata = {
  title: "Fotografía para Cumpleaños y Eventos | Celebraciones de Autor",
  description:
    "Documentamos sus celebraciones más exclusivas. Fiestas épicas, aniversarios y momentos irrepetibles capturados con una estética editorial y vibrante.",
  openGraph: {
    images: ["/images/home/cumpleanos-story.jpg"],
  },
};

export default function CumpleanosPage() {
  return (
    <main className="flex flex-col min-h-screen bg-black overflow-hidden">
      {/* 1. El Reveal de Celebración */}
      <CumpleanosHero />

      {/* 2. El Manifiesto del Evento */}
      <CumpleanosStory />

      {/* 3. El Vibe de la Fiesta (Galería) */}
      <CumpleanosBento />
      {/* <CumpleanosExperience /> */}

      {/* 4. Dinámica de Trabajo (El Timeline) */}
      <CumpleanosExperience />

      {/* 5. Social Proof de Eventos */}
      <TestimonialsSection
        eyebrow="Celebraciones Épicas"
        title="La energía de tu fiesta, atrapada para siempre."
        description="Clientes que decidieron no conformarse con fotos de celular y nos confiaron el registro de sus noches más memorables."
        featuredTestimonial={{
          quote:
            "Para mis 40 quería algo espectacular. El equipo no solo capturó la decoración y el glamour, sino la vibra real de la pista de baile. Parecen fotos sacadas del VIP de un club en Nueva York.",
          name: "Roberto V.",
          role: "Cumpleaños de 40",
        }}
        testimonials={[
          {
            quote:
              "Contratarlos para el 50 aniversario de mis padres fue la mejor decisión. Captaron la emoción pura sin que nadie se sintiera posando.",
            name: "Lucía M.",
            role: "Aniversario de Oro",
          },
          {
            quote:
              "La edición tiene una fuerza visual increíble. Las fotos transmiten exactamente lo divertido y exclusivo que fue el evento.",
            name: "Fernando & Clara",
            role: "Fiesta Privada",
          },
          {
            quote:
              "Puntuales, elegantes y súper invisibles durante la fiesta. Cuando entregaron la galería, todos nuestros invitados alucinaron.",
            name: "Valeria S.",
            role: "Cumpleaños de 30",
          },
        ]}
      />

      {/* 6. Conversión adaptada al universo de Eventos/Cumpleaños */}
      <CTASection
        badgeText="Eleve su celebración"
        title="Tu próximo gran hito "
        highlightText="merece una cobertura a la altura."
        description="Desde cenas íntimas de aniversario hasta fiestas de gran escala. Cuéntanos qué estás organizando y preparemos un registro visual inolvidable."
        tags={["Fiestas Exclusivas", "Aniversarios", "Fotografía Social"]}
        primaryButtonText="Cotizar Evento"
        primaryButtonHref="/contact?service=cumpleanos"
        secondaryButtonText="Ver Galería de Fiestas"
        secondaryButtonHref="/portfolio/cumpleanos"
        footerText="Diseñamos paquetes a la medida de su evento"
      />
    </main>
  );
}
