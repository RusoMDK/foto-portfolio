"use client";

import { motion } from "motion/react";
import Image from "next/image";

export default function BodasHero() {
  return (
    <section className="relative h-[100svh] w-full overflow-hidden bg-black flex items-center justify-center">
      {/* 1. Fondo animado: Un zoom-in hiper lento para dar sensación de acercamiento e intimidad */}
      <motion.div
        initial={{ scale: 1, opacity: 0 }}
        animate={{ scale: 1.05, opacity: 1 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/home/bodas-story.jpg"
          alt="Fotografía editorial de Bodas"
          fill
          priority
          className="object-cover object-center"
          quality={90}
        />
        <div className="absolute inset-0 bg-black/30 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />
      </motion.div>

      {/* 2. Contenido de texto */}
      <div className="relative z-20 flex flex-col items-center text-center px-6 max-w-4xl mx-auto mt-20">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
          className="uppercase tracking-[0.25em] text-[10px] md:text-xs text-[#D4AF37] mb-6 font-medium"
        >
          Fotoperiodismo de Lujo
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-white/95 leading-[1.1] tracking-tight mb-6"
        >
          El primer día <br className="hidden md:block" />
          <span className="italic font-light text-white/80">de su legado.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="text-white/60 font-light text-sm md:text-base max-w-md md:max-w-xl mx-auto"
        >
          Documentamos su boda con la discreción de un periodista y el ojo
          estético de una revista de alta costura. Momentos reales, elegancia
          atemporal.
        </motion.p>
      </div>

      {/* 3. Indicador de Scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 z-20 flex flex-col items-center gap-3"
      >
        <span className="uppercase tracking-widest text-[9px] text-white/40">
          Su Historia
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}
