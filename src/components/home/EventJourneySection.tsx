"use client";

import { motion } from "motion/react";

import Container from "@/components/ui/Container";

const journeySteps = [
  {
    id: "preparacion",
    number: "01",
    eyebrow: "Antes del evento",
    title:
      "Preparamos el mood, la energía y los momentos que no se pueden perder.",
    description:
      "Aquí definimos el enfoque visual de la cobertura para que el evento no se sienta improvisado, sino bien pensado desde antes de empezar.",
    bullets: [
      "Coordinación del estilo visual",
      "Momentos importantes a cubrir",
      "Sensación general que debe transmitir el día",
    ],
    accent: "from-violet-300/25 via-[#151515] to-fuchsia-700/15",
  },
  {
    id: "momento",
    number: "02",
    eyebrow: "El gran momento",
    title:
      "Capturamos la entrada, la ceremonia y las emociones que duran segundos.",
    description:
      "El corazón del evento pasa muy rápido. Por eso la cobertura combina atención al detalle, lectura emocional y dirección cuando hace falta.",
    bullets: [
      "Entradas y momentos principales",
      "Reacciones auténticas de familia e invitados",
      "Composición elegante sin perder naturalidad",
    ],
    accent: "from-amber-300/30 via-[#151515] to-orange-700/20",
  },
  {
    id: "fiesta",
    number: "03",
    eyebrow: "La celebración",
    title:
      "La fiesta también cuenta la historia: energía, abrazos, baile y locura bonita.",
    description:
      "No todo es ceremonia. La vibra de la fiesta, la familia reunida y la espontaneidad son parte de los recuerdos más valiosos.",
    bullets: [
      "Escenas espontáneas y familiares",
      "Ambiente, luces y celebración",
      "Cobertura viva con ritmo visual",
    ],
    accent: "from-cyan-300/30 via-[#151515] to-sky-700/20",
  },
  {
    id: "entrega",
    number: "04",
    eyebrow: "La entrega final",
    title:
      "Curamos la historia para que la galería no sea solo muchas fotos, sino recuerdos con intención.",
    description:
      "La edición y la selección final elevan todo. El objetivo no es entregar por entregar, sino construir una experiencia visual que se vuelva inolvidable.",
    bullets: [
      "Selección curada",
      "Edición con acabado premium",
      "Narrativa visual lista para revivir el evento",
    ],
    accent: "from-rose-300/30 via-[#151515] to-fuchsia-700/20",
  },
];

export default function EventJourneySection() {
  return (
    <section className="section-padding">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="section-eyebrow">La experiencia completa</p>
            <h2 className="font-display text-4xl leading-tight text-white md:text-5xl">
              Una historia bien contada se construye antes, durante y después
              del evento.
            </h2>
            <p className="mt-5 max-w-md text-base leading-8 text-white/70">
              Aquí empezamos a mostrar cómo trabaja el estudio de forma más
              narrativa: planea, acompaña, captura y luego transforma todo en
              una entrega con alma.
            </p>
          </div>

          <div className="grid gap-6">
            {journeySteps.map((step, index) => (
              <motion.article
                key={step.id}
                initial={{ opacity: 0, y: 40, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.65, delay: index * 0.05 }}
                className={`rounded-[32px] border border-white/10 bg-gradient-to-br ${step.accent} p-5`}
              >
                <div className="rounded-[26px] border border-white/10 bg-black/35 p-6 md:p-8">
                  <div className="grid gap-6 md:grid-cols-[110px_1fr] md:items-start">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-white/38">
                        Step
                      </p>
                      <p className="mt-3 font-display text-6xl leading-none text-[#d7b572]">
                        {step.number}
                      </p>
                    </div>

                    <div>
                      <p className="section-eyebrow">{step.eyebrow}</p>
                      <h3 className="font-display text-3xl leading-tight text-white md:text-4xl">
                        {step.title}
                      </h3>
                      <p className="mt-5 text-sm leading-8 text-white/72 md:text-base">
                        {step.description}
                      </p>

                      <div className="mt-6 grid gap-3 md:grid-cols-3">
                        {step.bullets.map((bullet) => (
                          <div
                            key={bullet}
                            className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/74"
                          >
                            {bullet}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
