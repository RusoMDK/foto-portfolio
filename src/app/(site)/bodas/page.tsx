import { Metadata } from "next";

// Componentes específicos de Bodas
import BodasHero from "@/components/bodas/BodasHero";
import BodasStory from "@/components/bodas/BodasStory";
import BodasBento from "@/components/bodas/BodasBento";
import BodasExperience from "@/components/bodas/BodasExperience";

// Componentes compartidos
import TestimonialsSection from "@/components/shared/TestimonialsSection";
import CTASection from "@/components/shared/CTASection";

export const metadata: Metadata = {
  title: "Fotografía de Bodas | Romance Atemporal y Cine",
  description:
    "Documentamos el día más importante de su vida con una mirada editorial y fotoperiodismo de lujo. Su historia de amor contada como una película.",
  openGraph: {
    images: ["/images/home/bodas-story.jpg"],
  },
};

export default function BodasPage() {
  return (
    <main className="flex flex-col min-h-screen bg-black overflow-hidden">
      {/* 1. El Reveal Cinematográfico */}
      <BodasHero />

      {/* 2. El Manifiesto Fotoperiodístico */}
      <BodasStory />

      {/* 3. La Curaduría Visual (Galería asimétrica) */}
      <BodasBento />

      {/* 4. El Proceso de la Boda */}
      <BodasExperience />

      {/* 5. Social Proof de Novios */}
      <TestimonialsSection
        eyebrow="Relatos de Amor"
        title="La tranquilidad de saber que sus recuerdos están en las mejores manos."
        description="Novios que confiaron en nuestra visión para eternizar el día que comienza su legado familiar."
        featuredTestimonial={{
          quote:
            "Revisar nuestro álbum fue como volver a vivir la boda, pero desde los ojos de un director de cine. Capturaron miradas y momentos que ni siquiera sabíamos que habían ocurrido.",
          name: "Elena & Mauricio",
          role: "Boda Destino",
        }}
        testimonials={[
          {
            quote:
              "Odio posar, pero nos hicieron sentir tan cómodos que nos olvidamos de las cámaras. El resultado es genuino y espectacular.",
            name: "Andrés G.",
            role: "Novio",
          },
          {
            quote:
              "La elegancia de cada toma es irreal. Lograron que el caos hermoso de la fiesta se viera como una editorial de revista.",
            name: "Familia Torres",
            role: "Cobertura Completa",
          },
          {
            quote:
              "Desde la primera reunión hasta la entrega final del álbum fine-art, la experiencia fue puro lujo y profesionalismo.",
            name: "Carla & Diego",
            role: "Boda Civil y Recepción",
          },
        ]}
      />

      {/* 6. Conversión adaptada al universo de Bodas */}
      <CTASection
        badgeText="Reserve su fecha"
        title="Su historia merece ser contada "
        highlightText="con la elegancia de un clásico del cine."
        description="Tomamos un número limitado de bodas al año para asegurar una entrega artística inigualable. Hablemos sobre los detalles de su celebración."
        tags={["Fotoperiodismo", "Retratos Editoriales", "Álbumes Fine-Art"]}
        primaryButtonText="Verificar Disponibilidad"
        primaryButtonHref="/contact?service=bodas"
        secondaryButtonText="Ver Galería de Bodas"
        secondaryButtonHref="/portfolio/bodas"
        footerText="Atención personalizada para cada pareja"
      />
    </main>
  );
}
