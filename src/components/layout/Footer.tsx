"use client";

import Link from "next/link";
import { Camera, Instagram, Mail, ArrowRight } from "lucide-react";

import Container from "@/components/ui/Container";
import { socialLinks } from "@/lib/constants";

export default function Footer() {
  const experiences = [
    { label: "Bodas de Autor", href: "/bodas" },
    { label: "Quinceañeras Editorial", href: "/quinces" },
    { label: "Eventos & Celebraciones", href: "/cumpleanos" },
    { label: "Portfolio Completo", href: "/portfolio" },
  ];

  const studio = [
    { label: "Sobre mí", href: "/about" },
    { label: "La Experiencia", href: "/services" },
    { label: "Contacto", href: "/contact" },
  ];

  return (
    <footer className="relative border-t border-white/5 bg-black pt-32 pb-12 overflow-hidden">
      {/* Elemento Decorativo: Texto de fondo gigante (marca de agua) */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 select-none pointer-events-none opacity-[0.02] whitespace-nowrap">
        <span className="font-display text-[20vw] font-bold text-white uppercase tracking-tighter">
          LUISMA VISUALS
        </span>
      </div>

      <Container>
        <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-12 lg:gap-x-12">
          {/* BLOQUE 1: EL MANIFIESTO (Ocupa 5 columnas) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Link href="/" className="flex items-center gap-3 group w-fit">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all duration-500 group-hover:border-[#d7b572]/40 group-hover:bg-[#d7b572]/5">
                  <Camera className="h-5 w-5 text-[#d7b572]" />
                </div>
                <span className="font-display text-3xl font-semibold tracking-tight text-white">
                  Luisma<span className="text-[#d7b572]">.</span>Visuals
                </span>
              </Link>
              <h2 className="mt-10 max-w-md font-display text-4xl leading-[1.1] text-white/90 md:text-5xl">
                Eternizando{" "}
                <span className="italic font-light text-white/60">
                  momentos
                </span>{" "}
                con intención artística.
              </h2>
            </div>

            <div className="mt-12 lg:mt-24">
              <p className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold mb-4">
                ¿Listo para tu historia?
              </p>
              <Link
                href="/contact"
                className="group flex items-center gap-3 text-xl text-white hover:text-[#d7b572] transition-colors"
              >
                Reserva tu fecha ahora
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />
              </Link>
            </div>
          </div>

          {/* BLOQUE 2: NAVEGACIÓN (Ocupa 7 columnas) */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
            {/* Columna Experiencias */}
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#d7b572] font-bold mb-8">
                Experiencias
              </p>
              <ul className="space-y-5">
                {experiences.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="group flex items-center text-[15px] text-white/50 transition-all hover:text-white"
                    >
                      <span className="relative overflow-hidden">
                        {item.label}
                        <span className="absolute bottom-0 left-0 w-0 h-px bg-[#d7b572] transition-all duration-300 group-hover:w-full" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Columna Estudio */}
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#d7b572] font-bold mb-8">
                Estudio
              </p>
              <ul className="space-y-5">
                {studio.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="group flex items-center text-[15px] text-white/50 transition-all hover:text-white"
                    >
                      <span className="relative overflow-hidden">
                        {item.label}
                        <span className="absolute bottom-0 left-0 w-0 h-px bg-[#d7b572] transition-all duration-300 group-hover:w-full" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Columna Social */}
            <div className="col-span-2 md:col-span-1">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#d7b572] font-bold mb-8">
                Síguenos
              </p>
              <div className="flex flex-col gap-5">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 text-[15px] text-white/50 hover:text-white transition-colors"
                  >
                    {social.label === "Instagram" && (
                      <Instagram className="h-4 w-4" />
                    )}
                    {social.label === "Email" && <Mail className="h-4 w-4" />}
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* LÍNEA FINAL (Cierre de página) */}
        <div className="mt-32 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-8">
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/20">
              © 2026 LUISMA VISUALS
            </p>
            <p className="hidden md:block text-[10px] uppercase tracking-[0.3em] text-white/20">
              Ubicación · Miami, FL & Worldwide
            </p>
          </div>

          <div className="flex gap-8">
            <Link
              href="/privacy"
              className="text-[10px] uppercase tracking-[0.2em] text-white/20 hover:text-[#d7b572] transition-colors"
            >
              Privacidad
            </Link>
            <Link
              href="/terms"
              className="text-[10px] uppercase tracking-[0.2em] text-white/20 hover:text-[#d7b572] transition-colors"
            >
              Términos
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
