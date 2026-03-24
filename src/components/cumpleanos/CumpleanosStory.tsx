"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";

export default function CumpleanosStory() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Animación Parallax Vertical:
  // La imagen se moverá desde un -15% hacia un 15% en el eje Y mientras haces scroll
  const imageY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const imageOpacity = useTransform(scrollYProgress, [0.8, 1], [1, 0.3]);

  return (
    <section
      ref={containerRef}
      className="relative bg-black text-white h-[200vh]"
    >
      {/* Contenedor Sticky */}
      <div className="sticky top-0 h-[100svh] flex flex-col md:flex-row items-center justify-center overflow-hidden">
        {/* Panel Izquierdo: Textos y Storytelling vibrante */}
        <div className="w-full md:w-1/2 px-8 md:px-16 lg:px-24 flex flex-col justify-center h-1/2 md:h-full z-10">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-[#D4AF37] uppercase tracking-[0.2em] text-xs mb-6"
          >
            La Atmósfera
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] mb-8"
          >
            El ritmo de la noche, <br />
            <span className="italic text-white/70 font-light">
              en imágenes.
            </span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6 text-white/60 font-light text-sm md:text-base max-w-md"
          >
            <p>
              No disparamos la cámara al azar. Cazamos la estética de la
              celebración: el brillo de las copas chocando, las carcajadas
              espontáneas, los abrazos de reencuentro y el clímax en la pista de
              baile.
            </p>
            <p>
              Nuestro estilo fusiona el fotoperiodismo con la fotografía de moda
              para que tu evento no solo se vea como una fiesta, sino como la
              fiesta más exclusiva del año. Tú disfrutas, nosotros documentamos
              la magia.
            </p>
          </motion.div>
        </div>

        {/* Panel Derecho: Imagen con Parallax Vertical */}
        <div className="w-full md:w-1/2 h-1/2 md:h-full relative overflow-hidden bg-black/50">
          {/* Fíjate que el contenedor que se anima tiene un h-[130%] para tener espacio de sobra para moverse sin mostrar bordes vacíos */}
          <motion.div
            style={{ y: imageY, opacity: imageOpacity }}
            className="absolute -top-[15%] left-0 w-full h-[130%]"
          >
            <Image
              src="/images/home/cumpleanos-portrait-01.jpg"
              alt="Retrato premium de evento y cumpleaños"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black via-black/20 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
