"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";

import Container from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function ExperienceHero() {
  return (
    <section className="relative overflow-hidden section-padding pt-16 md:pt-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(215,181,114,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(244,114,182,0.14),transparent_28%)]" />

      <Container className="relative z-10">
        <div className="grid gap-14 lg:grid-cols-[1fr_0.95fr] lg:items-center xl:gap-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white/65"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#d7b572]" />
              Quinces · Bodas · Cumpleaños
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08 }}
              className="mt-7 max-w-5xl font-display text-5xl leading-none font-semibold text-white md:text-7xl"
            >
              No tomamos solo fotos.{" "}
              <span className="text-gradient">
                Diseñamos recuerdos que se sienten gigantes.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16 }}
              className="mt-7 max-w-2xl text-lg leading-8 text-white/72 md:text-xl"
            >
              Un estudio fotográfico para eventos especiales donde cada quince,
              boda o cumpleaños se convierte en una experiencia visual elegante,
              emocional y memorable.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Button href="/contact" size="lg">
                Reservar experiencia
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <Button href="/portfolio" variant="secondary" size="lg">
                Ver estilo visual
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.32 }}
              className="mt-12 flex flex-wrap gap-3"
            >
              {[
                "Entrada soñada",
                "Ceremonia inolvidable",
                "Fiesta & emoción",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70"
                >
                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          <div className="grid gap-6 xl:gap-7">
            {/* Main visual */}
            <motion.div
              initial={{ opacity: 0, x: 18, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18 }}
              className="relative overflow-hidden rounded-[34px] border border-white/10 bg-white/5 p-3 shadow-2xl"
            >
              <div className="relative aspect-[5/6] overflow-hidden rounded-[28px] border border-white/10 xl:aspect-[4/5]">
                <Image
                  src="/images/home/hero-main.jpg"
                  alt="Estudio fotográfico de eventos"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 46vw"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/18 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                  <div className="max-w-[72%] rounded-[24px] border border-white/10 bg-black/45 p-5 backdrop-blur-md">
                    <p className="section-eyebrow">Estudio premium</p>
                    <h3 className="font-display text-3xl leading-tight text-white">
                      Eventos que se sienten grandes antes de convertirse en
                      recuerdos.
                    </h3>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Secondary editorial detail card */}
            <motion.div
              initial={{ opacity: 0, x: -10, y: 18 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.28 }}
              className="ml-auto w-full md:w-[78%] xl:w-[70%]"
            >
              <div className="overflow-hidden rounded-[28px] border border-white/10 bg-black/50 p-3 shadow-2xl backdrop-blur-xl">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] border border-white/10">
                  <Image
                    src="/images/home/details-editorial.jpg"
                    alt="Detalles editoriales del evento"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 78vw, 28vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                </div>

                <div className="pt-4">
                  <p className="text-xs uppercase tracking-[0.28em] text-white/40">
                    Detalles
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/72">
                    Flores, luces, mesa, textura y ambiente: lo pequeño también
                    cuenta la historia.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
