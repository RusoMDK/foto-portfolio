"use client";

import { motion } from "motion/react";
import Image from "next/image";

export default function CumpleanosBento() {
  return (
    <section className="py-24 md:py-32 bg-black px-6 md:px-12 lg:px-24">
      {/* Encabezado VIP */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-16 md:mb-24"
      >
        <span className="text-[#D4AF37] uppercase tracking-[0.2em] text-xs mb-4 block">
          Registro Visual
        </span>
        <h2 className="text-3xl md:text-5xl font-serif text-white/90 tracking-wide">
          La Estética de la <span className="italic text-white/70">Noche</span>
        </h2>
        <p className="mt-6 text-white/50 font-light max-w-lg mx-auto text-sm md:text-base">
          Luces vibrantes, movimiento y emociones sin filtro. Capturamos el
          glamour de tu evento desde todos sus ángulos.
        </p>
      </motion.div>

      {/* Grid Entrelazado (Bento VIP) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[300px]">
        {/* Imagen 1: Panorámica Superior Izquierda (El Vibe General) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 0.98 }}
          className="relative col-span-1 md:col-span-2 row-span-1 rounded-sm overflow-hidden group cursor-crosshair"
        >
          <Image
            src="/images/home/cumpleanos-story.jpg"
            alt="Ambiente y vibra de la celebración"
            fill
            className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 66vw"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-700" />
        </motion.div>

        {/* Imagen 2: Retrato Vertical Derecha (El Protagonista / Glamour) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          whileHover={{ scale: 0.98 }}
          className="relative col-span-1 row-span-1 md:row-span-2 rounded-sm overflow-hidden group cursor-crosshair"
        >
          <Image
            src="/images/home/cumpleanos-portrait-01.jpg"
            alt="Retrato premium en evento"
            fill
            className="object-cover object-top transition-transform duration-[1.5s] ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-700" />
        </motion.div>

        {/* Imagen 3: Panorámica Inferior Izquierda (Detalles / Luces) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          whileHover={{ scale: 0.98 }}
          className="relative col-span-1 md:col-span-2 row-span-1 rounded-sm overflow-hidden group cursor-crosshair"
        >
          <Image
            src="/images/home/cumpleanos-details-01.jpg"
            alt="Detalles estéticos de la fiesta"
            fill
            className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 66vw"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-700" />
        </motion.div>
      </div>
    </section>
  );
}
