// src/components/shared/AboutTemplate.tsx

"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Container from "@/components/ui/Container";

interface AboutProps {
  data: {
    name: string;
    role: string;
    bio_title: string;
    bio_description: string;
    image_url: string;
    signature_url?: string;
    stats: { label: string; value: string }[];
  };
}

export default function AboutTemplate({ data }: AboutProps) {
  return (
    <section className="py-24 bg-black overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* FOTO DEL DUEÑO (Editable) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:col-span-5 relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10"
          >
            <Image
              src={data.image_url || "/images/placeholder-profile.jpg"}
              alt={data.name}
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
              quality={100}
            />
          </motion.div>

          {/* TEXTO EDITABLE */}
          <div className="lg:col-span-7">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-[#d7b572] uppercase tracking-[0.3em] text-xs font-bold"
            >
              {data.role}
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="mt-6 font-display text-4xl md:text-6xl text-white leading-tight"
            >
              {data.bio_title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-8 text-white/60 text-lg leading-relaxed font-light"
            >
              {data.bio_description}
            </motion.p>

            {/* STATS DINÁMICAS */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-8 border-t border-white/10 pt-10">
              {data.stats.map((stat, index) => (
                <div key={index}>
                  <p className="font-display text-3xl text-white">
                    {stat.value}
                  </p>
                  <p className="text-[10px] uppercase tracking-widest text-white/40 mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
