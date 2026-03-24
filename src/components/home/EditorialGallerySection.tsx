"use client";

import Image from "next/image";
import { motion } from "motion/react";

import Container from "@/components/ui/Container";

const galleryItems = [
  {
    src: "/images/home/quinces-entry-01.jpg",
    alt: "Entrada de quinceañera",
    title: "Entrada soñada",
    tag: "Quinces",
    note: "La energía del gran momento, con glamour y presencia.",
    className: "md:col-span-2",
    aspect: "aspect-[16/10]",
  },
  {
    src: "/images/home/quinces-details-01.jpg",
    alt: "Detalles de quinceañera",
    title: "Detalles con brillo",
    tag: "Editorial",
    note: "Texturas, accesorios y pequeños lujos que elevan la historia.",
    className: "",
    aspect: "aspect-[4/5]",
  },
  {
    src: "/images/home/bodas-ceremony-01.jpg",
    alt: "Ceremonia de boda",
    title: "Ceremonia íntima",
    tag: "Bodas",
    note: "Promesas, emoción y una escena que se siente eterna.",
    className: "",
    aspect: "aspect-[4/5]",
  },
  {
    src: "/images/home/bodas-details-01.jpg",
    alt: "Detalles de boda",
    title: "Anillos, manos y ramo",
    tag: "Detalles",
    note: "Lo pequeño también tiene memoria y peso emocional.",
    className: "md:col-span-2",
    aspect: "aspect-[16/10]",
  },
  {
    src: "/images/home/cumpleanos-portrait-01.jpg",
    alt: "Retrato de cumpleaños",
    title: "Retrato espontáneo",
    tag: "Cumpleaños",
    note: "La alegría real también puede verse fina y cinematográfica.",
    className: "",
    aspect: "aspect-[4/5]",
  },
  {
    src: "/images/home/cumpleanos-details-01.jpg",
    alt: "Detalles de cumpleaños",
    title: "Pastel y celebración",
    tag: "Celebración",
    note: "Color, calidez y momentos que invitan a quedarse mirando.",
    className: "",
    aspect: "aspect-[4/5]",
  },
  {
    src: "/images/home/details-editorial.jpg",
    alt: "Decoración editorial del evento",
    title: "Ambiente editorial",
    tag: "Atmósfera",
    note: "Mesas, flores, velas y luz: el mood completo del evento.",
    className: "",
    aspect: "aspect-[4/5]",
  },
  {
    src: "/images/home/luxury-abstract-bg-01.jpg",
    alt: "Fondo abstracto premium",
    title: "Lujo visual",
    tag: "Moodboard",
    note: "Una pieza abstracta para reforzar la identidad de campaña.",
    className: "md:col-span-2",
    aspect: "aspect-[16/10]",
  },
] as const;

export default function EditorialGallerySection() {
  return (
    <section className="section-padding">
      <Container>
        <div className="mb-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="section-eyebrow">Galería editorial</p>
            <h2 className="font-display text-4xl leading-tight text-white md:text-5xl">
              Escenas, detalles y recuerdos convertidos en una campaña visual.
            </h2>
          </div>

          <p className="max-w-2xl text-base leading-8 text-white/70 md:text-lg">
            Esta sección mezcla momentos grandes, retratos, detalles y
            atmósferas para que la home se sienta más viva, más inmersiva y
            mucho más premium.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {galleryItems.map((item, index) => (
            <motion.article
              key={item.src}
              initial={{ opacity: 0, y: 36, scale: 0.985 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.22 }}
              transition={{ duration: 0.55, delay: index * 0.04 }}
              className={`group overflow-hidden rounded-[30px] border border-white/10 bg-white/5 ${item.className}`}
            >
              <div className={`relative overflow-hidden ${item.aspect}`}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                  <div className="max-w-xl rounded-[24px] border border-white/10 bg-black/30 p-4 backdrop-blur-md">
                    <p className="text-xs uppercase tracking-[0.28em] text-white/45">
                      {item.tag}
                    </p>
                    <h3 className="mt-2 font-display text-3xl leading-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-white/72">
                      {item.note}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
