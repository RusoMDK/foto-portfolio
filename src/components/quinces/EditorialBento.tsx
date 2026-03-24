"use client";

import { motion } from "motion/react";
import Image from "next/image";

export default function EditorialBento() {
  return (
    <section className="py-24 md:py-32 bg-black px-6 md:px-12 lg:px-24">
      {/* Encabezado elegante */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-16 md:mb-24"
      >
        <span className="text-[#D4AF37] uppercase tracking-[0.2em] text-xs mb-4 block">
          Portfolio
        </span>
        <h2 className="text-3xl md:text-5xl font-serif text-white/90 tracking-wide">
          Dirección de <span className="italic text-white/70">Arte</span>
        </h2>
        <p className="mt-6 text-white/50 font-light max-w-lg mx-auto text-sm md:text-base">
          Cada detalle, desde el vestido hasta la mirada, capturado con
          precisión cinematográfica para crear una obra atemporal.
        </p>
      </motion.div>

      {/* Grid Asimétrico (Bento UI) */}
      {/* ✅ MEJORA: Subimos auto-rows-[350px] a [450px] en desktop para que las fotos no se 'piquen' tanto */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[300px] md:auto-rows-[450px]">
        {/* Imagen 1: Principal (Ocupa 2 columnas y 2 filas en desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 0.98 }}
          className="relative col-span-1 md:col-span-2 row-span-1 md:row-span-2 rounded-sm overflow-hidden group cursor-crosshair"
        >
          <Image
            src="/images/home/quinces-story.jpg"
            alt="Retrato principal Quinceañera"
            fill
            // ✅ object-top asegura que no corte la cabeza si la foto es muy alta
            className="object-cover object-top transition-transform duration-[1.5s] ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 66vw"
            quality={95} // ✅ MEJORA: Calidad muy alta para el bento
          />
          {/* Overlay sutil al hacer hover */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-700" />
        </motion.div>

        {/* Imagen 2: Detalle superior derecho */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          whileHover={{ scale: 0.98 }}
          className="relative col-span-1 row-span-1 rounded-sm overflow-hidden group cursor-crosshair"
        >
          <Image
            src="/images/home/quinces-details-01.jpg"
            alt="Detalles del vestido"
            fill
            //object-center está bien aquí para detalles
            className="object-cover object-center transition-transform duration-[1.5s] ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
            quality={95}
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-700" />
        </motion.div>

        {/* Imagen 3: Editorial inferior derecho */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          whileHover={{ scale: 0.98 }}
          className="relative col-span-1 row-span-1 rounded-sm overflow-hidden group cursor-crosshair"
        >
          <Image
            src="/images/home/details-editorial.jpg"
            alt="Captura editorial"
            fill
            className="object-cover object-center transition-transform duration-[1.5s] ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
            quality={95}
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-700" />
        </motion.div>
      </div>
    </section>
  );
}
