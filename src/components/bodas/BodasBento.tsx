"use client";

import { motion } from "motion/react";
import Image from "next/image";

export default function BodasBento() {
  return (
    <section className="py-24 md:py-32 bg-black px-6 md:px-12 lg:px-24">
      {/* Encabezado elegante para Bodas */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-16 md:mb-24"
      >
        <span className="text-[#D4AF37] uppercase tracking-[0.2em] text-xs mb-4 block">
          Curaduría Visual
        </span>
        <h2 className="text-3xl md:text-5xl font-serif text-white/90 tracking-wide">
          El Arte del <span className="italic text-white/70">Detalle</span>
        </h2>
        <p className="mt-6 text-white/50 font-light max-w-lg mx-auto text-sm md:text-base">
          Desde la caída de la seda en su vestido hasta la textura de los
          anillos. Nada escapa a nuestra mirada narrativa.
        </p>
      </motion.div>

      {/* Grid Asimétrico Variante Bodas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[300px] md:auto-rows-[350px]">
        {/* Imagen 1: Retrato Vertical (Ocupa 1 columna entera y 2 filas hacia abajo) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 0.98 }}
          className="relative col-span-1 row-span-1 md:row-span-2 rounded-sm overflow-hidden group cursor-crosshair"
        >
          <Image
            src="/images/home/bodas-details-01.jpg"
            alt="Detalles del vestido y accesorios"
            fill
            className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-700" />
        </motion.div>

        {/* Imagen 2: Panorámica Superior (Ocupa 2 columnas y 1 fila) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          whileHover={{ scale: 0.98 }}
          className="relative col-span-1 md:col-span-2 row-span-1 rounded-sm overflow-hidden group cursor-crosshair"
        >
          <Image
            src="/images/home/bodas-story.jpg"
            alt="Momentos de la Boda"
            fill
            className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 66vw"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-700" />
        </motion.div>

        {/* Imagen 3: Panorámica Inferior (Ocupa 2 columnas y 1 fila) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          whileHover={{ scale: 0.98 }}
          className="relative col-span-1 md:col-span-2 row-span-1 rounded-sm overflow-hidden group cursor-crosshair"
        >
          <Image
            src="/images/home/details-editorial.jpg"
            alt="Captura editorial del banquete"
            fill
            className="object-cover object-top transition-transform duration-[1.5s] ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 66vw"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-700" />
        </motion.div>
      </div>
    </section>
  );
}
