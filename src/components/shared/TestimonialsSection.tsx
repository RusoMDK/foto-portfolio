"use client";

import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";

import Container from "@/components/ui/Container";

// 1. Definimos las interfaces para TypeScript (Ingeniería limpia)
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

interface TestimonialsSectionProps {
  featuredTestimonial?: Testimonial;
  testimonials?: Testimonial[];
  eyebrow?: string;
  title?: string;
  description?: string;
}

// 2. Data por defecto (La que usas para la Home)
const defaultFeatured: Testimonial = {
  quote:
    "No fue solo tomar fotos. Fue acompañarnos en uno de los días más importantes de nuestra vida y convertirlo en algo que todavía se siente vivo cada vez que lo vemos.",
  name: "María & Daniel",
  role: "Boda premium",
};

const defaultTestimonials: Testimonial[] = [
  {
    quote:
      "La quince de mi hija quedó como una película. Cada foto tiene emoción, presencia y una elegancia que de verdad impresiona.",
    name: "Laura Gómez",
    role: "Quinceañera",
  },
  {
    quote:
      "Lo que más nos gustó fue la mezcla entre dirección y naturalidad. Todo se veía fino, pero nada se sentía forzado.",
    name: "Carlos Herrera",
    role: "Cumpleaños familiar",
  },
  {
    quote:
      "La entrega final se sintió muy cuidada. No eran fotos sueltas: era una historia visual con alma.",
    name: "Andrea Morales",
    role: "Evento especial",
  },
];

export default function TestimonialsSection({
  featuredTestimonial = defaultFeatured,
  testimonials = defaultTestimonials,
  eyebrow = "Confianza real",
  title = "Cuando una experiencia se hace bien, la gente no solo la recuerda: la recomienda.",
  description = "Nos enorgullece crear memorias visuales que trascienden el tiempo. La confianza de nuestros clientes es el reflejo de nuestro compromiso con el arte, la elegancia y la sensibilidad en cada captura.",
}: TestimonialsSectionProps) {
  return (
    <section className="section-padding">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          {/* Testimonio Destacado (Panel Izquierdo) */}
          <motion.article
            initial={{ opacity: 0, y: 36, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="glass-panel-strong p-7 md:p-9"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                <Quote className="h-5 w-5 text-[#d7b572]" />
              </div>

              <div>
                <p className="section-eyebrow !mb-1">Testimonio destacado</p>
                <div className="flex items-center gap-1 text-[#f4d58d]">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
              </div>
            </div>

            <blockquote className="mt-8 font-display text-3xl leading-tight text-white md:text-4xl">
              “{featuredTestimonial.quote}”
            </blockquote>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-lg font-semibold text-white">
                {featuredTestimonial.name}
              </p>
              <p className="mt-1 text-sm uppercase tracking-[0.2em] text-white/45">
                {featuredTestimonial.role}
              </p>
            </div>
          </motion.article>

          {/* Testimonios Secundarios y Textos (Panel Derecho) */}
          <div>
            <p className="section-eyebrow">{eyebrow}</p>
            <h2 className="font-display text-4xl leading-tight text-white md:text-5xl">
              {title}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
              {description}
            </p>

            <div className="mt-8 grid gap-4">
              {testimonials.map((testimonial, index) => (
                <motion.article
                  key={testimonial.name}
                  initial={{ opacity: 0, x: 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.06,
                    ease: "easeOut",
                  }}
                  className="glass-panel p-5 md:p-6"
                >
                  <p className="text-sm leading-7 text-white/74">
                    “{testimonial.quote}”
                  </p>

                  <div className="mt-5">
                    <p className="text-base font-semibold text-white">
                      {testimonial.name}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/45">
                      {testimonial.role}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
