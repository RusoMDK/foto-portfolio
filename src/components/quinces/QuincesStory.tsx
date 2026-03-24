"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";

export default function QuincesStory() {
  // Referencia al contenedor principal para rastrear el scroll
  const containerRef = useRef<HTMLDivElement>(null);

  // Hook de Motion para obtener el progreso del scroll dentro de este componente
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Animaciones basadas en el scroll (Parallax y Opacidad)
  // Mientras haces scroll, la imagen escala de 1 a 1.15 suavemente
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  // La imagen se desvanece un poco al llegar al final de la sección
  const imageOpacity = useTransform(scrollYProgress, [0.8, 1], [1, 0.3]);

  return (
    <section
      ref={containerRef}
      className="relative bg-black text-white h-[200vh]"
    >
      {/* Contenedor Sticky: Se queda pegado a la pantalla durante los 200vh */}
      <div className="sticky top-0 h-[100svh] flex flex-col md:flex-row items-center justify-center overflow-hidden">
        {/* Panel Izquierdo: Textos y Storytelling */}
        <div className="w-full md:w-1/2 px-8 md:px-16 lg:px-24 flex flex-col justify-center h-1/2 md:h-full z-10">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-[#D4AF37] uppercase tracking-[0.2em] text-xs mb-6"
          >
            Nuestra Visión
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] mb-8"
          >
            Más que una fiesta, <br />
            <span className="italic text-white/70 font-light">
              una transición.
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
              Los quince años marcan el inicio de una nueva etapa. Nuestro
              enfoque documental y editorial captura la dualidad de este
              momento: la inocencia que se despide y la mujer que comienza a
              brillar con luz propia.
            </p>
            <p>
              Inspirados en la fotografía de moda y el cine europeo, creamos
              retratos que trascienden el tiempo. Sin poses forzadas, solo tu
              autenticidad elevada a su máxima expresión estética.
            </p>
          </motion.div>
        </div>

        {/* Panel Derecho: Imagen con Parallax */}
        <div className="w-full md:w-1/2 h-1/2 md:h-full relative overflow-hidden bg-black/50">
          <motion.div
            style={{ scale: imageScale, opacity: imageOpacity }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src="/images/home/quinces-entry-01.jpg"
              alt="Fotografía editorial de Quinceañera"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 50vw"
              quality={100} // ✅ MEJORA: Nitidez total en el parallax
            />
            {/* Gradiente para fusionar la imagen suavemente con el fondo negro del texto en móvil y desktop */}
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black via-black/20 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
