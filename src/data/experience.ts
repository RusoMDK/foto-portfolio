"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

import Container from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function ExperienceHero() {
  return (
    <section className="relative overflow-hidden section-padding pt-16 md:pt-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(215,181,114,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(244,114,182,0.14),transparent_28%)]" />

      <Container className="relative z-10">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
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
              {["Entrada soñada", "Ceremonia inolvidable", "Fiesta & emoción"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70"
                  >
                    {item}
                  </span>
                ),
              )}
            </motion.div>
          </div>

          <div className="relative min-h-[28rem]">
            <motion.div
              initial={{ opacity: 0, x: 20, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="absolute left-0 top-6 w-[78%] rounded-[30px] border border-white/10 bg-gradient-to-br from-rose-300/30 via-[#151515] to-fuchsia-700/20 p-4 shadow-2xl"
            >
              <div className="aspect-[4/5] rounded-[24px] border border-white/10 bg-black/30 p-6">
                <div className="flex h-full flex-col justify-between rounded-[20px] border border-white/10 bg-white/5 p-5">
                  <div>
                    <p className="section-eyebrow">Quinces</p>
                    <h3 className="font-display text-3xl text-white">
                      Glamour, magia y una noche de película.
                    </h3>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/25 p-4 text-sm text-white/72">
                    Placeholder visual para vestido, entrada, sesión y detalles.
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -10, y: 16 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.28 }}
              className="absolute bottom-0 right-0 w-[70%] rounded-[30px] border border-white/10 bg-gradient-to-br from-amber-300/30 via-[#151515] to-orange-700/20 p-4 shadow-2xl"
            >
              <div className="aspect-[16/11] rounded-[24px] border border-white/10 bg-black/30 p-6">
                <div className="flex h-full flex-col justify-between rounded-[20px] border border-white/10 bg-white/5 p-5">
                  <div>
                    <p className="section-eyebrow">Bodas & cumpleaños</p>
                    <h3 className="font-display text-3xl text-white">
                      Emoción real con presencia premium.
                    </h3>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-black/25 p-4 text-sm text-white/70">
                      Ceremonia y abrazos
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/25 p-4 text-sm text-white/70">
                      Fiesta y recuerdos
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}