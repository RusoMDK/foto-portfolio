"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Check, Sparkles, ArrowUpRight } from "lucide-react"; // ✅ Añadimos ArrowUpRight

import Container from "@/components/ui/Container";
import { Button } from "@/components/ui/Button"; // ✅ Importamos tu componente Button

const sections = [
  {
    id: "quinces",
    step: "01",
    label: "Quinces",
    href: "/quinces", // ✅ Añadimos la ruta correspondiente
    title: "Quinces que se sienten como una película",
    description:
      "Vestido, entrada, familia, glamour y emoción. Una experiencia visual diseñada para que la noche se recuerde como algo épico.",
    image: "/images/home/quinces-story.jpg",
    accent: "from-rose-300/30 via-[#151515] to-fuchsia-700/20",
    bullets: [
      "Sesión elegante antes del evento",
      "Entrada soñada y momentos clave",
      "Retratos con vibra editorial",
    ],
    railCopy:
      "Abrimos con presencia, glamour y esa sensación de noche soñada que lo cambia todo.",
    mood: "Glamour editorial · brillo · familia",
    goals: [
      "Presentar a la protagonista con una entrada poderosa.",
      "Construir una atmósfera de lujo y emoción desde el primer vistazo.",
      "Convertir cada retrato en una escena inolvidable.",
    ],
    microLabel: "Lo que estamos construyendo",
  },
  {
    id: "bodas",
    step: "02",
    label: "Bodas",
    href: "/bodas", // ✅ Añadimos la ruta correspondiente
    title: "Bodas contadas con emoción y presencia premium",
    description:
      "Desde la ceremonia hasta los abrazos y detalles pequeños, todo se construye como una narrativa visual con alma.",
    image: "/images/home/bodas-story.jpg",
    accent: "from-amber-300/30 via-[#151515] to-orange-700/20",
    bullets: [
      "Ceremonia y promesas",
      "Detalles que pasan rápido",
      "Historia visual curada",
    ],
    railCopy:
      "Aquí la historia se vuelve más íntima: promesas, detalles y emoción real en primer plano.",
    mood: "Calidez · solemnidad · intimidad",
    goals: [
      "Capturar promesas y miradas que duran segundos, pero pesan una vida.",
      "Dar protagonismo a los detalles pequeños que sostienen la memoria del día.",
      "Mantener una narrativa elegante sin perder verdad emocional.",
    ],
    microLabel: "Lo que buscamos en este capítulo",
  },
  {
    id: "cumpleanos",
    step: "03",
    label: "Cumpleaños",
    href: "/cumpleanos", // ✅ Añadimos la ruta correspondiente
    title: "Cumpleaños llenos de energía, familia y recuerdos reales",
    description:
      "Fiestas vivas, momentos espontáneos y escenas que luego terminan siendo las más valiosas cuando pasa el tiempo.",
    image: "/images/home/cumpleanos-story.jpg",
    accent: "from-cyan-300/30 via-[#151515] to-sky-700/20",
    bullets: [
      "Cobertura familiar y espontánea",
      "Ambiente, risas y celebración",
      "Entrega con ritmo y emoción",
    ],
    railCopy:
      "Cerramos con energía, familia y celebración: el lado más vivo, humano y compartible del evento.",
    mood: "Alegría · celebración · recuerdos reales",
    goals: [
      "Mantener la energía de la fiesta sin perder la estética premium.",
      "Dar espacio a risas, abrazos y espontaneidad familiar.",
      "Cerrar la experiencia con una sensación cálida, viva y memorable.",
    ],
    microLabel: "Objetivos de este momento",
  },
] as const;

const CHAPTER_HEIGHT = "min-h-[150svh] md:min-h-[160svh]";

export default function EventStorySection() {
  const journeyRef = useRef<HTMLDivElement | null>(null);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ["start start", "end end"],
  });

  const progressScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const nodes = chapterRefs.current.filter(Boolean) as HTMLElement[];
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const centered = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!centered) return;

        const idx = Number(
          (centered.target as HTMLElement).dataset.index ?? "0",
        );

        if (!Number.isNaN(idx)) {
          setActiveIndex(idx);
        }
      },
      {
        root: null,
        rootMargin: "-35% 0px -35% 0px",
        threshold: [0.15, 0.3, 0.45, 0.6, 0.75],
      },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20 md:py-28">
      <div ref={journeyRef}>
        <Container className="lg:grid lg:grid-cols-[420px_minmax(0,1fr)] lg:gap-10 lg:items-stretch">
          {/* LEFT: timeline distributed by phase (Sin cambios, es perfecto) */}
          <aside className="hidden lg:block">
            <div className="relative h-full">
              {/* Full rail */}
              <div className="absolute left-5 top-0 bottom-0 w-px bg-white/10" />
              <motion.div
                style={{ scaleY: progressScaleY }}
                className="absolute left-5 top-0 bottom-0 w-px origin-top bg-gradient-to-b from-[#d7b572] via-white to-transparent"
              />

              <div className="grid gap-0">
                {sections.map((item, index) => {
                  const isActive = activeIndex === index;
                  const isPassed = index < activeIndex;

                  return (
                    <section
                      key={item.id}
                      className={`relative ${CHAPTER_HEIGHT}`}
                    >
                      {/* Marker centered in its own phase zone */}
                      <div className="absolute left-0 top-1/2 z-20 -translate-y-1/2">
                        <motion.span
                          animate={{
                            backgroundColor:
                              isActive || isPassed ? "#d7b572" : "#000000",
                            borderColor:
                              isActive || isPassed
                                ? "#d7b572"
                                : "rgba(255,255,255,0.2)",
                            scale: isActive ? 1.12 : 1,
                            boxShadow: isActive
                              ? "0 0 0 8px rgba(215,181,114,0.12)"
                              : isPassed
                                ? "0 0 0 5px rgba(215,181,114,0.08)"
                                : "0 0 0 4px rgba(255,255,255,0.04)",
                          }}
                          transition={{ duration: 0.4, ease: "easeOut" }}
                          className="block h-4 w-4 rounded-full border"
                        />
                      </div>

                      {/* Sticky content that lives inside each phase */}
                      <div className="sticky top-8 flex h-[calc(100svh-4rem)] items-center pl-12">
                        <motion.div
                          animate={{
                            opacity: isActive ? 1 : isPassed ? 0.72 : 0.32,
                            x: isActive ? 10 : 0,
                            scale: isActive ? 1 : 0.985,
                          }}
                          transition={{ duration: 0.4, ease: "easeOut" }}
                          className="w-full"
                        >
                          <p className="section-eyebrow">Scroll experience</p>

                          <div className="mb-4 grid grid-cols-3 gap-2">
                            {sections.map((phase, phaseIndex) => {
                              const phasePassed = phaseIndex <= activeIndex;
                              return (
                                <div
                                  key={phase.id}
                                  className={`h-1.5 rounded-full transition ${
                                    phasePassed ? "bg-[#d7b572]" : "bg-white/10"
                                  }`}
                                />
                              );
                            })}
                          </div>

                          <p className="text-xs uppercase tracking-[0.25em] text-white/38">
                            {item.step}
                          </p>
                          <h3 className="mt-2 text-2xl font-semibold text-white">
                            {item.label}
                          </h3>

                          <AnimatePresence mode="wait" initial={false}>
                            {isActive ? (
                              <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 10, scale: 0.985 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -8, scale: 0.985 }}
                                transition={{ duration: 0.35, ease: "easeOut" }}
                                className={`mt-4 rounded-[24px] border border-white/10 bg-gradient-to-br ${item.accent} p-[1px]`}
                              >
                                <div className="rounded-[23px] bg-black/45 p-4 backdrop-blur-xl">
                                  <div className="flex items-center justify-between gap-3">
                                    <p className="section-eyebrow !mb-0">
                                      {item.step} · En foco ahora
                                    </p>
                                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white/55">
                                      <Sparkles className="h-3 w-3 text-[#d7b572]" />
                                      Activo
                                    </div>
                                  </div>

                                  <p className="mt-3 text-sm leading-7 text-white/74">
                                    {item.railCopy}
                                  </p>

                                  <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-3">
                                    <p className="text-[10px] uppercase tracking-[0.24em] text-white/42">
                                      Sensación
                                    </p>
                                    <p className="mt-2 text-sm text-white/76">
                                      {item.mood}
                                    </p>
                                  </div>

                                  <div className="mt-4">
                                    <p className="text-[10px] uppercase tracking-[0.24em] text-white/42">
                                      {item.microLabel}
                                    </p>

                                    <div className="mt-3 space-y-2.5">
                                      {item.goals.map((goal, goalIndex) => (
                                        <motion.div
                                          key={goal}
                                          initial={{ opacity: 0, x: -10 }}
                                          animate={{ opacity: 1, x: 0 }}
                                          transition={{
                                            duration: 0.28,
                                            delay: goalIndex * 0.05,
                                            ease: "easeOut",
                                          }}
                                          className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3"
                                        >
                                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#d7b572]/18 text-[#f6dfad]">
                                            <Check className="h-3.5 w-3.5" />
                                          </span>
                                          <p className="text-sm leading-7 text-white/74">
                                            {goal}
                                          </p>
                                        </motion.div>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            ) : null}
                          </AnimatePresence>
                        </motion.div>
                      </div>
                    </section>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* RIGHT: Content cards */}
          <div className="grid gap-0">
            {sections.map((item, index) => {
              const isActive = activeIndex === index;

              return (
                <section
                  key={item.id}
                  ref={(el) => {
                    chapterRefs.current[index] = el;
                  }}
                  data-index={index}
                  className={`flex items-center py-10 ${CHAPTER_HEIGHT}`}
                >
                  <motion.article
                    initial={{ opacity: 0, y: 42, scale: 0.985 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: false, amount: 0.22 }}
                    transition={{ duration: 0.75, ease: "easeOut" }}
                    animate={{
                      opacity: isActive ? 1 : 0.8,
                      scale: isActive ? 1 : 0.992,
                      y: isActive ? 0 : 10,
                    }}
                    className={`w-full rounded-[32px] border border-white/10 bg-gradient-to-br ${item.accent} p-5`}
                  >
                    <div
                      className={`grid gap-6 rounded-[26px] border border-white/10 bg-black/35 p-6 md:p-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center ${
                        index % 2 === 1 ? "lg:grid-cols-[0.98fr_1.02fr]" : ""
                      }`}
                    >
                      <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                        <p className="section-eyebrow">
                          {item.step} · {item.label}
                        </p>

                        <h3 className="font-display max-w-2xl text-4xl leading-tight text-white md:text-5xl">
                          {item.title}
                        </h3>

                        <p className="mt-5 max-w-2xl text-base leading-8 text-white/72 md:text-lg">
                          {item.description}
                        </p>

                        {/* ✅ INYECCIÓN DE CONVERSIÓN PREMIUM */}
                        <div className="mt-8">
                          <Button
                            href={item.href} // ✅ Usa el href definido en las constantes
                            variant="secondary"
                            size="md"
                            className="group border-[#d7b572]/20 hover:border-[#d7b572]/50 bg-[#d7b572]/5 text-white"
                          >
                            Explorar experiencia completa
                            <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </Button>
                        </div>

                        <div className="mt-10 grid gap-4 md:grid-cols-3">
                          {" "}
                          {/* Subimos mt-6 a mt-10 para dar aire */}
                          {item.bullets.map((bullet) => (
                            <div
                              key={bullet}
                              className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/74"
                            >
                              {bullet}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                        <motion.div
                          animate={{
                            y: isActive ? 0 : 12,
                            scale: isActive ? 1 : 0.992,
                          }}
                          transition={{ duration: 0.5, ease: "easeOut" }}
                          className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-3 shadow-[0_20px_60px_rgba(0,0,0,0.22)]"
                        >
                          <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] border border-white/10">
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              className="object-cover transition duration-700 ease-out"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </motion.article>
                </section>
              );
            })}
          </div>
        </Container>
      </div>
    </section>
  );
}
