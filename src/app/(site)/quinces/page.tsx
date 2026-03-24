// src/app/(site)/quinces/page.tsx

import { Metadata } from "next";

import QuincesHero from "@/components/quinces/QuincesHero";
import QuincesStory from "@/components/quinces/QuincesStory";
import EditorialBento from "@/components/quinces/EditorialBento";
import QuincesExperience from "@/components/quinces/QuincesExperience";
import CTASection from "@/components/shared/CTASection";
import TestimonialsSection from "@/components/shared/TestimonialsSection";

// import TestimonialsSection from "@/components/home/TestimonialsSection";

export const metadata: Metadata = {
  title: "Sesiones de Quinceañera | Experiencia Cinematográfica",
  description:
    "Tu esencia. Tu momento. Tu legado. Sesiones fotográficas premium para quinceañeras con dirección de arte editorial y estilo de alta costura.",
  openGraph: {
    images: ["/images/home/quinces-story.jpg"],
  },
};

export default function QuincesPage() {
  return (
    <main className="flex flex-col min-h-screen bg-black overflow-hidden">
      <QuincesHero />
      <QuincesStory />
      <EditorialBento />
      <QuincesExperience />

      {/* <TestimonialsSection /> */}

      <TestimonialsSection
        eyebrow="El Legado"
        title="Más que fotografías, es cómo te hacen sentir."
        description="Escucha a las protagonistas que ya vivieron la experiencia. Nuestro mayor logro es ver cómo descubren su propia luz y seguridad frente a nuestra cámara."
        featuredTestimonial={{
          quote:
            "Ver a mi hija transformada, brillando con tanta seguridad... no fueron solo fotos, fue documentar su paso a mujer con una elegancia que nos dejó sin palabras. El álbum es el tesoro de nuestra casa.",
          name: "Isabel & Valentina",
          role: "Sesión Editorial de 15 Años",
        }}
        testimonials={[
          {
            quote:
              "La dirección de arte fue impecable. Me sentí como si estuviera en la portada de Vogue. Cero poses rígidas, todo fluyó.",
            name: "Sofía M.",
            role: "Quinceañera",
          },
          {
            quote:
              "El nivel de detalle en la iluminación y la paciencia del equipo hicieron que los nervios desaparecieran al instante.",
            name: "Familia Robles",
            role: "Cobertura de Evento",
          },
          {
            quote:
              "Capturaron mi esencia real pero en su versión más glamurosa. Las fotos superaron cualquier expectativa que tenía de Pinterest.",
            name: "Camila V.",
            role: "Sesión Pre-Quinces",
          },
        ]}
      />

      {/* Aquí usamos el CTA dinámico con el copy premium para Quinces */}
      <CTASection
        badgeText="Comienza tu experiencia"
        title="Diseñemos tu sesión de 15 años. "
        highlightText="Alta costura, dirección de arte y tu esencia pura."
        description="Hablemos sobre tu visión, los vestidos y cómo haremos de este día una experiencia cinematográfica inolvidable. Cuéntanos qué imaginas y lo haremos realidad."
        tags={[
          "Asesoría de vestuario",
          "Dirección de arte",
          "Entrega fine-art",
        ]}
        primaryButtonText="Agendar Consulta"
        primaryButtonHref="/contact?service=quinces"
        secondaryButtonText="Ver Galería Completa"
        secondaryButtonHref="/portfolio/quinces"
        footerText="Reserva exclusiva y cupos limitados"
      />
    </main>
  );
}
