"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

// Copywriting enfocado en control, energía y resultados VIP
const experienceSteps = [
  {
    step: "01",
    title: "La Visión",
    description:
      "Entendemos el pulso de tu celebración. ¿Es una cena íntima con luz tenue o una fiesta masiva con DJ y luces estroboscópicas? Diseñamos el enfoque fotográfico para que coincida con la energía de tu evento.",
  },
  {
    step: "02",
    title: "Presencia Invisible",
    description:
      "Llegamos antes para documentar el montaje y los detalles de la locación. Durante la fiesta, nos mezclamos con la multitud. Nada de interrumpir el baile para pedir fotos grupales rígidas; cazamos la espontaneidad.",
  },
  {
    step: "03",
    title: "Cobertura Flash & Ambiente",
    description:
      "Dominamos tanto la luz natural como la iluminación de club. Utilizamos técnicas de flash directo y arrastre para darle a la pista de baile ese look de editorial de moda nocturna.",
  },
  {
    step: "04",
    title: "La Colección Final",
    description:
      "Edición vibrante y curada. Entregamos una galería digital optimizada tanto para impresión de alta calidad como para que revientes tus redes sociales al día siguiente.",
  },
];

export default function CumpleanosExperience() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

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
            Dinámica de Trabajo
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-white/90">
            Control total,{" "}
            <span className="italic text-white/70">energía pura</span>
          </h2>
        </motion.div>

        {/* Contenedor del Timeline */}
        <div className="relative">
          {/* Línea de fondo */}
          <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 md:-translate-x-1/2" />

          {/* Línea dorada animada */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[27px] md:left-1/2 top-0 w-[2px] bg-gradient-to-b from-[#D4AF37] to-[#8B7322] md:-translate-x-1/2 origin-top"
          />

          {/* Pasos */}
          <div className="space-y-16 md:space-y-32">
            {experienceSteps.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={item.step}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {/* Número indicador */}
                  <div className="absolute left-0 md:left-1/2 top-0 -translate-x-0 md:-translate-x-1/2 flex items-center justify-center w-14 h-14 rounded-full bg-black border border-white/20 z-10">
                    <span className="font-serif text-[#D4AF37] text-lg">
                      {item.step}
                    </span>
                  </div>

                  {/* Tarjeta */}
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
