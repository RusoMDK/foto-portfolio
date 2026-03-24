"use client";

import { motion } from "motion/react";
import { ArrowUpRight, CalendarHeart } from "lucide-react";

import Container from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

// Definimos la interfaz para que TypeScript sepa qué datos puede recibir
interface CTASectionProps {
  badgeText?: string;
  title?: string;
  highlightText?: string;
  description?: string;
  tags?: string[];
  primaryButtonText?: string;
  primaryButtonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
  footerText?: string;
  showSecondaryButton?: boolean;
}

export default function CTASection({
  // Valores por defecto (mantienen la Home intacta)
  badgeText = "Reserva tu fecha",
  title = "Tu evento dura una noche. ",
  highlightText = "La forma en que lo recordarás puede durar toda la vida.",
  description = "Si quieres una experiencia visual cuidada, elegante y emocional, este es el momento de dar el siguiente paso. Cuéntanos la fecha, la idea y la vibra del evento, y construimos algo memorable.",
  tags = ["Respuesta rápida", "Experiencia premium", "Cobertura con intención"],
  primaryButtonText = "Reservar experiencia",
  primaryButtonHref = "/contact",
  secondaryButtonText = "Ver portfolio",
  secondaryButtonHref = "/portfolio",
  footerText = "Cuéntanos fecha, tipo de evento y estilo",
  showSecondaryButton = true,
}: CTASectionProps) {
  return (
    <section className="section-padding pt-10">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="glass-panel-strong overflow-hidden p-8 md:p-12"
        >
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-white/60">
                <CalendarHeart className="h-3.5 w-3.5 text-[#d7b572]" />
                {badgeText}
              </div>

              {/* Título dividido para mantener el text-gradient */}
              <h2 className="mt-6 max-w-4xl font-display text-4xl leading-tight font-semibold text-white md:text-6xl">
                {title}
                <span className="text-gradient">{highlightText}</span>
              </h2>

              {/* Descripción */}
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/72 md:text-lg">
                {description}
              </p>

              {/* Tags dinámicos */}
              <div className="mt-6 flex flex-wrap gap-3">
                {tags.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/68"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Botones */}
            <div className="flex w-full flex-col gap-4 lg:w-[280px]">
              <Button href={primaryButtonHref} size="lg" className="w-full">
                {primaryButtonText}
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>

              {showSecondaryButton && (
                <Button
                  href={secondaryButtonHref}
                  variant="secondary"
                  size="lg"
                  className="w-full"
                >
                  {secondaryButtonText}
                </Button>
              )}

              <p className="text-center text-xs uppercase tracking-[0.22em] text-white/40">
                {footerText}
              </p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
