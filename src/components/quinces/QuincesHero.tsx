"use client";

import { motion } from "motion/react";
import Image from "next/image";

export default function QuincesHero() {
  return (
    <section className="relative h-[100svh] w-full overflow-hidden bg-black flex items-center justify-center">
      {/* 1. Fondo animado (The Reveal)
        Iniciamos con la imagen ligeramente escalada (1.05) y la llevamos a 1.
        La duración de 1.8s con un easing personalizado da esa sensación de "respiración" cinematográfica.
      */}
      <motion.div
        initial={{ scale: 1.05, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: [0.25, 0.1, 0.25, 1] }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/home/quinces-story.jpg" // Usa la imagen más potente que tengas de quinces
          alt="Fotografía editorial para Quinceañeras"
          fill
          priority // CRÍTICO: Esto le dice a Next.js que cargue esta imagen primero (LCP)
          className="object-cover object-center"
          quality={100} // ✅ MEJORA: Calidad máxima para nitidez premium
        />

        {/* Overlays: Vitales para diseño premium. 
          - El primero oscurece un poco toda la imagen.
          - El segundo es un gradiente que asegura que el texto del centro y el 
            indicador de scroll abajo siempre sean legibles, sin importar la foto.
        */}
        <div className="absolute inset-0 bg-black/20 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black z-10" />
      </motion.div>

      {/* 2. Contenido de texto (Tipografía y jerarquía) */}
      <div className="relative z-20 flex flex-col items-center text-center px-6 max-w-4xl mx-auto mt-16 md:mt-20">
        {/* Kicker / Eyebrow: Tono dorado champagne, tracking muy amplio */}
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
          className="uppercase tracking-[0.3em] text-[10px] md:text-xs text-[#D4AF37] mb-6 font-medium"
        >
          Colección Alta Costura
        </motion.span>

        {/* Titular Principal: Uso de serif y cursiva para romper la rigidez */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-white/95 leading-[1.1] tracking-tight mb-6"
        >
          Tu esencia. <br className="hidden md:block" />
          <span className="italic font-light text-white/80">Tu legado.</span>
        </motion.h1>

        {/* Subtítulo: Lenguaje emocional y comercial */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-white/60 font-light text-sm md:text-base max-w-md md:max-w-xl mx-auto"
        >
          No es solo una celebración. Es el retrato cinematográfico de tu
          juventud, diseñado con la elegancia y dirección de arte de una revista
          de moda.
        </motion.p>
      </div>

      {/* 3. Indicador de Scroll: Micro-interacción que guía al usuario */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 z-20 flex flex-col items-center gap-3"
      >
        <span className="uppercase tracking-widest text-[9px] text-white/40">
          Descubre la experiencia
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
