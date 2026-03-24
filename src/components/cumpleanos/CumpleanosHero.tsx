"use client";

import { motion } from "motion/react";
import Image from "next/image";

export default function CumpleanosHero() {
  return (
    <section className="relative h-[100svh] w-full overflow-hidden bg-black flex items-center justify-center">
      {/* 1. Fondo animado: Un ligero paneo y escala para dar sensación de fiesta y dinamismo */}
      <motion.div
        initial={{ scale: 1.1, x: -15, opacity: 0 }}
        animate={{ scale: 1, x: 0, opacity: 1 }}
        transition={{ duration: 2.2, ease: [0.25, 0.1, 0.25, 1] }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/home/cumpleanos-story.jpg" // Imagen potente y vibrante
          alt="Fotografía premium de celebraciones y cumpleaños"
          fill
          priority
          className="object-cover object-center"
          quality={90}
        />
        {/* Overlays: Un poco más oscuros aquí para que resalten los destellos si la foto tiene luces de fiesta */}
        <div className="absolute inset-0 bg-black/40 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent z-10" />
      </motion.div>

      {/* 2. Contenido de texto: Copywriting enfocado en energía y exclusividad */}
      <div className="relative z-20 flex flex-col items-center text-center px-6 max-w-4xl mx-auto mt-20">
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
          className="uppercase tracking-[0.25em] text-[10px] md:text-xs text-[#D4AF37] mb-6 font-medium"
        >
          Celebraciones de Autor
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-white/95 leading-[1.1] tracking-tight mb-6"
        >
          La energía de tu noche, <br className="hidden md:block" />
          <span className="italic font-light text-white/80">
            inmortalizada.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="text-white/60 font-light text-sm md:text-base max-w-md md:max-w-xl mx-auto"
        >
          Desde cenas íntimas de aniversario hasta fiestas épicas. Documentamos
          el clímax de tu celebración con una estética vibrante, elegante y
          digna de editorial.
        </motion.p>
      </div>

      {/* 3. Indicador de Scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-10 z-20 flex flex-col items-center gap-3"
      >
        <span className="uppercase tracking-widest text-[9px] text-white/40">
          Descubre el Estilo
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
