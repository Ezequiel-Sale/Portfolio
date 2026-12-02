"use client";
import { ChangeEvent, FormEvent, useRef, useState } from "react";
import emailjs from "emailjs-com";
import { Mail } from "lucide-react";
import { profile } from "@/data/dataProfile";
import Reveal from "@/components/Reveal";

// Credenciales públicas de EmailJS (las mismas que usaba el formulario anterior).
const EMAILJS_SERVICE = "service_470nr1h";
const EMAILJS_TEMPLATE = "template_0k0oog7";
const EMAILJS_PUBLIC_KEY = "n0O6aFCx_KHd4rnfR";

type Fields = { nombre: string; email: string; message: string };
type Status = "idle" | "sending" | "sent" | "error";

const empty: Fields = { nombre: "", email: "", message: "" };

const validate = (v: Fields) => {
  const e: Partial<Fields> = {};
  if (!v.nombre.trim()) e.nombre = "Ingresá tu nombre.";
  if (!v.email.trim()) e.email = "Ingresá tu email.";
  else if (!/\S+@\S+\.\S+/.test(v.email)) e.email = "El email no es válido.";
  if (!v.message.trim()) e.message = "Contame sobre tu proyecto.";
  return e;
};

const inputClass =
  "min-h-12 rounded-lg border border-line-strong bg-primary px-3.5 py-3 text-[15px] text-ink placeholder:text-subtle/70 focus:border-accent focus:outline-none aria-[invalid=true]:border-red-400";

const Contact = () => {
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [status, setStatus] = useState<Status>("idle");

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name as keyof Fields]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0 || !form.current) return;

    setStatus("sending");
    try {
      await emailjs.sendForm(EMAILJS_SERVICE, EMAILJS_TEMPLATE, form.current, EMAILJS_PUBLIC_KEY);
      setStatus("sent");
      setValues(empty);
    } catch (err) {
      // EmailJS devuelve { status, text } con el motivo (por ejemplo, un servicio de Gmail desconectado).
      const { status: code, text } = (err ?? {}) as { status?: number; text?: string };
      console.error(`EmailJS ${code ?? ""}: ${text ?? err}`);
      setStatus("error");
    }
  };

  return (
    <section id="contacto" className="container pb-24">
      <Reveal className="flex flex-wrap gap-12 rounded-3xl border border-line bg-card p-8 md:p-16">
        <div className="flex flex-[1_1_320px] flex-col gap-5">
          <span className="eyebrow">04 — Contacto</span>
          <h2 className="font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.02em] md:text-5xl">
            ¿Tenés un proyecto en mente? Hablemos.
          </h2>
          <p className="text-muted">Abierto a oportunidades como desarrollador Full Stack o Backend. ¡Escribime!</p>
          <a
            href={`mailto:${profile.email}`}
            className="flex min-h-11 items-center gap-2.5 font-mono text-[15px] hover:text-accent"
          >
            <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
            {profile.email}
          </a>
        </div>

        <form
          ref={form}
          onSubmit={onSubmit}
          noValidate
          className="grid min-w-0 flex-[999_1_420px] grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <label className="flex flex-col gap-2 text-sm text-muted">
            Nombre
            <input
              name="nombre"
              type="text"
              autoComplete="name"
              placeholder="Tu nombre"
              value={values.nombre}
              onChange={onChange}
              aria-invalid={!!errors.nombre}
              aria-describedby={errors.nombre ? "err-nombre" : undefined}
              className={inputClass}
            />
            {errors.nombre && (
              <span id="err-nombre" className="text-[13px] text-red-300">
                {errors.nombre}
              </span>
            )}
          </label>
          <label className="flex flex-col gap-2 text-sm text-muted">
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="tu@email.com"
              value={values.email}
              onChange={onChange}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "err-email" : undefined}
              className={inputClass}
            />
            {errors.email && (
              <span id="err-email" className="text-[13px] text-red-300">
                {errors.email}
              </span>
            )}
          </label>
          <label className="flex flex-col gap-2 text-sm text-muted sm:col-span-2">
            Mensaje
            <textarea
              name="message"
              rows={5}
              placeholder="Contame sobre tu proyecto"
              value={values.message}
              onChange={onChange}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "err-message" : undefined}
              className={`${inputClass} resize-y`}
            />
            {errors.message && (
              <span id="err-message" className="text-[13px] text-red-300">
                {errors.message}
              </span>
            )}
          </label>
          <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
            <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
              {status === "sending" ? "Enviando…" : "Enviar mensaje"}
            </button>
            <p role="status" aria-live="polite" className="text-sm">
              {status === "sent" && <span className="text-accent">¡Gracias! Tu mensaje fue enviado.</span>}
              {status === "error" && (
                <span className="text-red-300">
                  No se pudo enviar. Probá de nuevo o escribime a {profile.email}.
                </span>
              )}
            </p>
          </div>
        </form>
      </Reveal>
    </section>
  );
};

export default Contact;
