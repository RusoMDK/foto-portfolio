import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle } from "lucide-react";

import ContactForm from "@/components/contact/ContactForm";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { createPageTitle } from "@/lib/metadata";

export const metadata: Metadata = {
  title: createPageTitle("Contacto"),
};

const contactPoints = [
  {
    icon: Mail,
    title: "Email",
    value: "hola@luismavisuals.com",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "+1 (305) 555-0189",
  },
  {
    icon: MapPin,
    title: "Base",
    value: "Miami, Florida",
  },
];

export default function ContactPage() {
  return (
    <section className="section-padding pt-16 md:pt-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionTitle
              eyebrow="Contacto"
              title="Haz que la primera impresión se vea tan bien como el trabajo"
              description="Aquí vamos a convertir curiosidad en oportunidades. Luego lo conectamos a correo, WhatsApp o CRM, como gente peligrosa."
            />

            <div className="mt-8 grid gap-4">
              {contactPoints.map((point) => {
                const Icon = point.icon;

                return (
                  <div key={point.title} className="glass-panel p-5">
                    <div className="flex items-center gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/6">
                        <Icon className="h-5 w-5 text-[#d7b572]" />
                      </span>

                      <div>
                        <p className="text-sm text-white/45">{point.title}</p>
                        <p className="text-white/78">{point.value}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
