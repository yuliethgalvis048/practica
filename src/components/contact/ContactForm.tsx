"use client";

import { FormEvent, useState } from "react";
import { addMessage } from "@/lib/contact-store";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, Loader2 } from "lucide-react";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) errors.name = "El nombre es obligatorio";
  if (!values.email.trim()) {
    errors.email = "El email es obligatorio";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Introduce un email válido";
  }
  if (!values.subject.trim()) errors.subject = "El asunto es obligatorio";
  if (!values.message.trim()) {
    errors.message = "El mensaje es obligatorio";
  } else if (values.message.trim().length < 10) {
    errors.message = "El mensaje debe tener al menos 10 caracteres";
  }

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validation = validate(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setStatus("loading");
    setTimeout(() => {
      addMessage(values);
      setStatus("success");
      setValues(initialState);
    }, 600);
  }

  if (status === "success") {
    return (
      <div
        className="flex flex-col items-center rounded-3xl bg-brand-50 p-10 text-center"
        role="status"
      >
        <CheckCircle2 className="h-16 w-16 text-brand-500" aria-hidden />
        <h3 className="mt-4 text-2xl font-bold">¡Mensaje enviado!</h3>
        <p className="mt-2 max-w-md text-brand-muted">
          Gracias por contactarnos. Te responderemos en menos de 24 horas.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Enviar otro mensaje
        </Button>
      </div>
    );
  }

  const inputClass = (field: keyof FormState) =>
    `mt-2 w-full rounded-2xl border-2 bg-white px-4 py-3 outline-none transition ${
      errors[field]
        ? "border-red-400 focus:border-red-500"
        : "border-brand-200 focus:border-brand-500"
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white p-6 shadow-xl shadow-black/5 sm:p-10"
      noValidate
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-semibold text-brand-text">
            Nombre *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={values.name}
            onChange={handleChange}
            className={inputClass("name")}
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className="mt-1 text-sm text-red-600" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-semibold text-brand-text">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            className={inputClass("email")}
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-sm text-red-600" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="subject" className="text-sm font-semibold text-brand-text">
          Asunto *
        </label>
        <select
          id="subject"
          name="subject"
          value={values.subject}
          onChange={handleChange}
          className={inputClass("subject")}
          aria-invalid={!!errors.subject}
        >
          <option value="">Selecciona un asunto</option>
          <option value="Pedido">Hacer un pedido</option>
          <option value="Corporativo">Pedido corporativo</option>
          <option value="Consulta">Consulta general</option>
          <option value="Otro">Otro</option>
        </select>
        {errors.subject && (
          <p className="mt-1 text-sm text-red-600" role="alert">
            {errors.subject}
          </p>
        )}
      </div>

      <div className="mt-6">
        <label htmlFor="message" className="text-sm font-semibold text-brand-text">
          Mensaje *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={handleChange}
          className={`${inputClass("message")} resize-none`}
          aria-invalid={!!errors.message}
        />
        {errors.message && (
          <p className="mt-1 text-sm text-red-600" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        className="mt-8 w-full sm:w-auto"
        disabled={status === "loading"}
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
            Enviando...
          </>
        ) : (
          "Enviar mensaje"
        )}
      </Button>
    </form>
  );
}
