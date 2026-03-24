"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const experienceSteps = [
  {
    step: "01",
    title: "Conceptualización",
    description:
      "Nos reunimos para entender tu estilo, paleta de colores y la historia que quieres contar. Creamos un moodboard exclusivo para tu sesión.",
  },
  {
    step: "02",
    title: "Dirección de Arte",
    description:
      "Seleccionamos locaciones premium, coordinamos con estilistas y diseñamos la iluminación para lograr un acabado digno de portada de revista.",
  },
  {
    step: "03",
    title: "La Sesión",
    description:
      "Un día dedicado enteramente a ti. Te guiamos en cada pose y movimiento, asegurando que te sientas cómoda, empoderada y espectacular.",
  },
  {
    step: "04",
    title: "El Legado",
    description:
      "Edición meticulosa de cada fotografía y entrega en formatos fine-art. No entregamos archivos, entregamos patrimonio familiar.",
  },
];

export default function QuincesExperience() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Hook para rastrear el scroll dentro de esta sección específica
  const { scrollYProgress } = useScroll({
    target: containerRef,
    // Empezamos a animar cuando el top del contenedor toca el centro de la pantalla
    // Terminamos cuando el bottom del contenedor toca el centro de la pantalla
    offset: ["start center", "end center"],
  });

  // Animamos la altura de la línea dorada basándonos en el scroll
  // En lugar de escalar, animamos el maxHeight de 0% a 100%
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-black relative">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20 md:mb-32"
        >
          <span className="text-[#D4AF37] uppercase tracking-[0.2em] text-xs mb-4 block">
            El Proceso
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-white/90">
            La Experiencia{" "}
            <span className="italic text-white/70">Signature</span>
          </h2>
        </motion.div>

        {/* Contenedor del Timeline */}
        <div className="relative">
          {/* Línea de fondo (gris sutil/transparente) */}
          <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 md:-translate-x-1/2" />

          {/* Línea dorada animada con scroll */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[27px] md:left-1/2 top-0 w-[2px] bg-gradient-to-b from-[#D4AF37] to-[#8B7322] md:-translate-x-1/2 origin-top"
          />

          {/* Pasos de la experiencia */}
          <div className="space-y-16 md:space-y-32">
            {experienceSteps.map((item, index) => {
              // Alternar izquierda/derecha en desktop
              const isEven = index % 2 === 0;

              return (
                <div
                  key={item.step}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {/* Círculo indicador / Número */}
                  <div className="absolute left-0 md:left-1/2 top-0 -translate-x-0 md:-translate-x-1/2 flex items-center justify-center w-14 h-14 rounded-full bg-black border border-white/20 z-10">
                    <span className="font-serif text-[#D4AF37] text-lg">
                      {item.step}
                    </span>
                  </div>

                  {/* Tarjeta de Contenido */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -20 : 20, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className={`ml-20 md:ml-0 md:w-[45%] ${
                      isEven ? "md:pr-12" : "md:pl-12"
                    }`}
                  >
                    <div className="pt-2">
                      <h3 className="text-2xl font-serif text-white/90 mb-4">
                        {item.title}
                      </h3>
                      <p className="text-white/60 font-light text-sm md:text-base leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
