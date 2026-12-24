"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactFormValues } from "@/lib/contactSchema";

export default function ContactForm() {
  const [status, setStatus] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (response.ok) {
        setStatus("Mensaje enviado. Te respondo pronto.");
        reset();
      } else {
        setStatus("No se pudo enviar. Probá de nuevo más tarde.");
      }
    } catch {
      setStatus("Falló la conexión. Probá de nuevo más tarde.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      <div>
        <label htmlFor="name" className="meta mb-2 block">
          Nombre
        </label>
        <input id="name" placeholder="Tu nombre" className="field" {...register("name")} />
        {errors.name && <p className="validation-message">{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="email" className="meta mb-2 block">
          Email
        </label>
        <input id="email" placeholder="tu@email.com" className="field" {...register("email")} />
        {errors.email && <p className="validation-message">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="subject" className="meta mb-2 block">
          Asunto
        </label>
        <input id="subject" placeholder="¿De qué se trata?" className="field" {...register("subject")} />
        {errors.subject && <p className="validation-message">{errors.subject.message}</p>}
      </div>

      <div>
        <label htmlFor="message" className="meta mb-2 block">
          Mensaje
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Contame sobre tu proyecto o consulta..."
          className="field"
          {...register("message")}
        />
        {errors.message && <p className="validation-message">{errors.message.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting} className="submit">
        {isSubmitting ? "Enviando..." : "Enviar mensaje →"}
      </button>

      <p aria-live="polite" className="text-white">{status}</p>
    </form>
  );
}
