"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

// Copywriting específico para Bodas: Madurez, paz mental y legado.
const experienceSteps = [
  {
    step: "01",
    title: "El Encuentro",
    description:
      "Tomamos un café (o una copa de vino) para conocer su historia. Analizamos el timeline de su día, los detalles que más les importan y la estética visual que soñaron para su boda.",
  },
  {
    step: "02",
    title: "Scouting & Planificación",
    description:
      "Semanas antes del evento, visitamos la locación. Estudiamos la luz natural, los espacios arquitectónicos y diseñamos un plan de cobertura para que el día de la boda no haya improvisaciones.",
  },
  {
    step: "03",
    title: "Cobertura Documental",
    description:
      "El gran día fluimos como invitados invisibles. Sin interrumpir momentos para pedir sonrisas falsas. Documentamos la tensión antes de la ceremonia, las lágrimas de los padres y la euforia de la fiesta.",
  },
  {
    step: "04",
    title: "Entrega Fine-Art",
    description:
      "Cada fotografía pasa por un proceso de etalonaje (color grading) cinematográfico. Entregamos una galería digital impecable y, opcionalmente, un álbum encuadernado a mano que heredará su familia.",
  },
];

export default function BodasExperience() {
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
            Nuestro Método
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-white/90">
            Paz mental en{" "}
            <span className="italic text-white/70">cada paso</span>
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
