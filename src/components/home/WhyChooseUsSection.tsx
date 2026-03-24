"use client";

import { motion } from "motion/react";
import {
  Camera,
  HeartHandshake,
  Image as ImageIcon,
  Sparkles,
} from "lucide-react";

import Container from "@/components/ui/Container";

const reasons = [
  {
    icon: Camera,
    eyebrow: "Dirección visual",
    title: "No solo cubrimos el evento. Diseñamos cómo se va a recordar.",
    description:
      "Cada escena se trabaja con intención para que la historia tenga presencia, elegancia y una identidad visual que se sienta realmente premium.",
  },
  {
    icon: HeartHandshake,
    eyebrow: "Experiencia humana",
    title: "La emoción real importa tanto como la estética.",
    description:
      "Sabemos cuándo dirigir, cuándo observar y cuándo dejar que el momento respire. Eso hace que las imágenes se sientan auténticas y poderosas.",
  },
  {
    icon: ImageIcon,
    eyebrow: "Edición cuidada",
    title: "La entrega final se construye con criterio, no con volumen.",
    description:
      "No se trata de entregar muchas fotos porque sí. Se trata de seleccionar, curar y pulir una historia visual que valga la pena revivir.",
  },
  {
    icon: Sparkles,
    eyebrow: "Resultado premium",
    title: "Cada detalle debe sentirse a la altura de un día irrepetible.",
    description:
      "Desde la cobertura hasta el acabado final, todo está pensado para que la experiencia se vea fina, memorable y con valor real.",
  },
] as const;

export default function WhyChooseUsSection() {
  return (
    <section className="section-padding">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="section-eyebrow">Por qué elegirnos</p>
            <h2 className="font-display text-4xl leading-tight text-white md:text-5xl">
              La diferencia no está solo en la cámara. Está en cómo hacemos
              sentir cada recuerdo.
            </h2>
          </div>

          <p className="max-w-2xl text-base leading-8 text-white/70 md:text-lg">
            Queremos que quien visite esta web entienda algo muy simple: aquí no
            se trata solo de tomar fotos bonitas, sino de acompañar momentos
            irrepetibles con sensibilidad, dirección y acabado premium.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <motion.article
                key={reason.title}
                initial={{ opacity: 0, y: 34, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                  ease: "easeOut",
                }}
                className="glass-panel luxury-hover motion-soft p-6 md:p-7"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                    <Icon className="h-5 w-5 text-[#d7b572]" />
                  </div>

                  <div>
                    <p className="section-eyebrow !mb-2">{reason.eyebrow}</p>
                    <h3 className="font-display text-3xl leading-tight text-white">
                      {reason.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-white/72 md:text-base">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
