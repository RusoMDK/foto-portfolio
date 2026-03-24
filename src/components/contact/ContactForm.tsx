"use client";

import { useState } from "react";

import { Button } from "@/components/ui/Button";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      sessionType: String(formData.get("sessionType") || ""),
      budget: String(formData.get("budget") || ""),
      message: String(formData.get("message") || ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "No se pudo enviar el formulario.");
      }

      setStatus("success");
      setMessage("Mensaje enviado. Luego lo conectamos a correo o WhatsApp sin drama.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Ocurrió un error inesperado al enviar el formulario.",
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel p-6 md:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm text-white/70">
          Nombre
          <input
            name="name"
            required
            placeholder="Tu nombre"
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-white/25"
          />
        </label>

        <label className="grid gap-2 text-sm text-white/70">
          Email
          <input
            name="email"
            type="email"
            required
            placeholder="tuemail@ejemplo.com"
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-white/25"
          />
        </label>

        <label className="grid gap-2 text-sm text-white/70">
          Tipo de sesión
          <input
            name="sessionType"
            required
            placeholder="Retrato, boda, campaña, producto..."
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-white/25"
          />
        </label>

        <label className="grid gap-2 text-sm text-white/70">
          Presupuesto aproximado
          <input
            name="budget"
            placeholder="Ej. 500 - 1200 USD"
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-white/25"
          />
        </label>

        <label className="grid gap-2 text-sm text-white/70 md:col-span-2">
          Cuéntame la idea
          <textarea
            name="message"
            required
            rows={6}
            placeholder="Describe la sesión, la fecha estimada, la vibra visual o cualquier referencia."
            className="rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-white/25"
          />
        </label>
      </div>

      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <Button type="submit" size="lg" disabled={status === "sending"}>
          {status === "sending" ? "Enviando..." : "Enviar propuesta"}
        </Button>

        {message ? (
          <p
            className={`text-sm ${
              status === "error" ? "text-red-300" : "text-emerald-300"
            }`}
          >
            {message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
