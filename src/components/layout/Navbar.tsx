"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Camera, ArrowUpRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

import { navLinks } from "@/lib/constants";
import Container from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const normalizedPath = useMemo(() => pathname ?? "/", [pathname]);

  useEffect(() => {
    setIsOpen(false);
  }, [normalizedPath]);

  function isActive(href: string) {
    if (href === "/") {
      return normalizedPath === "/";
    }
    return normalizedPath === href || normalizedPath.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
      <Container className="flex h-20 items-center justify-between gap-6">
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-3 group">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-colors group-hover:border-[#d7b572]/50">
            <Camera className="h-5 w-5 text-[#d7b572]" />
          </span>

          <div>
            <p className="font-display text-2xl font-semibold tracking-wide text-white">
              Luisma <span className="text-[#d7b572]">Visuals</span>
            </p>
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">
              Estudio Fotográfico
            </p>
          </div>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative text-sm tracking-wide transition-all duration-300 py-2",
                isActive(link.href)
                  ? "text-white"
                  : "text-white/60 hover:text-white",
              )}
            >
              {link.label}
              {/* Indicador de página activa: una línea dorada sutil abajo */}
              {isActive(link.href) && (
                <span className="absolute bottom-0 left-0 h-[1px] w-full bg-[#d7b572]" />
              )}
            </Link>
          ))}
        </nav>

        {/* CTA DESKTOP */}
        <div className="hidden md:block">
          <Button
            href="/contact"
            variant="secondary"
            size="md"
            className="border-[#d7b572]/20 hover:border-[#d7b572]/50"
          >
            Reservar sesión
            <ArrowUpRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {/* MOBILE TOGGLE */}
        <button
          type="button"
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10 md:hidden"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {/* MOBILE MENU */}
      <div
        className={cn(
          "overflow-hidden border-t border-white/10 bg-black/95 backdrop-blur-2xl transition-all duration-500 ease-in-out md:hidden",
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <Container className="py-8">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center justify-between rounded-xl px-5 py-4 text-base transition-all",
                  isActive(link.href)
                    ? "bg-white/10 text-white border border-white/10"
                    : "text-white/60 hover:bg-white/5 hover:text-white",
                )}
              >
                {link.label}
                {isActive(link.href) && (
                  <div className="h-1.5 w-1.5 rounded-full bg-[#d7b572]" />
                )}
              </Link>
            ))}
          </nav>

          <div className="mt-8">
            <Button
              href="/contact"
              variant="secondary"
              size="lg"
              className="w-full bg-[#d7b572]/10 text-[#d7b572] border-[#d7b572]/20"
            >
              Reservar sesión
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </Container>
      </div>
    </header>
  );
}
