"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";

export default function BodasStory() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Animación invertida para variar respecto a Quinces:
  // Aquí la imagen empieza ligeramente grande y se achica a su tamaño normal (1.15 -> 1)
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
  const imageOpacity = useTransform(scrollYProgress, [0.8, 1], [1, 0.3]);

  return (
    <section
      ref={containerRef}
      className="relative bg-black text-white h-[200vh]"
    >
      {/* Contenedor Sticky: Fíjate en el md:flex-row-reverse para cambiar el ritmo visual */}
      <div className="sticky top-0 h-[100svh] flex flex-col md:flex-row-reverse items-center justify-center overflow-hidden">
        {/* Panel Derecho: Textos y Storytelling de Bodas */}
        <div className="w-full md:w-1/2 px-8 md:px-16 lg:px-24 flex flex-col justify-center h-1/2 md:h-full z-10">
          <motion.span
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-[#D4AF37] uppercase tracking-[0.2em] text-xs mb-6"
          >
            Nuestro Enfoque
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] mb-8"
          >
            Instantes fugaces, <br />
            <span className="italic text-white/70 font-light">
              recuerdos eternos.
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
              Creemos en el fotoperiodismo de lujo. No interrumpimos su
              celebración para forzar poses incómodas; en su lugar, nos
              convertimos en observadores silenciosos que documentan la belleza
              de lo auténtico.
            </p>
            <p>
              Una lágrima inesperada, un abrazo íntimo, la luz del atardecer
              filtrándose durante la ceremonia. Capturamos la atmósfera de su
              día para que, al ver su álbum en 20 años, no solo recuerden cómo
              se veían, sino exactamente cómo se sentían.
            </p>
          </motion.div>
        </div>

        {/* Panel Izquierdo: Imagen con Parallax */}
        <div className="w-full md:w-1/2 h-1/2 md:h-full relative overflow-hidden bg-black/50">
          <motion.div
            style={{ scale: imageScale, opacity: imageOpacity }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src="/images/home/bodas-ceremony-01.jpg" // Usando una de tus imágenes de bodas
              alt="Fotografía documental de ceremonia de boda"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {/* Gradiente ajustado porque ahora el texto está a la derecha */}
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-l from-black via-black/20 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
