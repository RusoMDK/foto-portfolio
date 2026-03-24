"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/data/config"; // ✅ Importamos el cerebro

export default function AboutPage() {
  const { owner } = siteConfig;

  return (
    <main className="bg-black min-h-screen pt-20">
      <section className="py-24 overflow-hidden">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* FOTO EDITABLE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
            >
              <Image
                src={owner.image}
                alt={owner.name}
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </motion.div>

            {/* CONTENIDO EDITABLE */}
            <div className="lg:col-span-7">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="text-[#d7b572] uppercase tracking-[0.4em] text-[10px] font-bold"
              >
                {owner.role}
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-6 font-display text-5xl md:text-7xl text-white leading-[1.1]"
              >
                {owner.bioTitle}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-10 text-white/50 text-lg md:text-xl leading-relaxed font-light max-w-2xl"
              >
                {owner.bioDescription}
              </motion.p>

              {/* STATS DINÁMICAS */}
              <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-12 border-t border-white/10 pt-12">
                {owner.stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    <p className="font-display text-4xl text-white font-medium">
                      {stat.value}
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-[#d7b572] mt-2 font-bold">
                      {stat.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Aquí podrías reutilizar tu componente de Testimonios o CTA */}
    </main>
  );
}
