"use client";

import { useState, type FormEvent } from "react";

export function AsesoresForm() {
  const [notice, setNotice] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(
      "El envío de solicitudes requiere conectar el servicio de formularios (en Framer operaba con Framer Forms). Por ahora puedes contactarnos directamente vía WhatsApp o a ventas@indomo.com.",
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-5xl rounded-[var(--indomo-radius-card)] border border-black/10 bg-surface-white p-6 sm:p-10"
      aria-label="Formulario de solicitud para asesores"
    >
      <div className="space-y-6">
        <div>
          <label
            htmlFor="asesor-name"
            className="mb-2 block text-base font-semibold text-ink-primary"
          >
            Nombre Completo*
          </label>
          <input
            id="asesor-name"
            name="Name"
            type="text"
            required
            placeholder="Escribe tu nombre"
            className="indomo-focus-ring w-full rounded-xl border border-black/10 bg-black/[0.03] px-4 py-3.5 text-base text-ink-primary placeholder:text-ink-muted/70"
          />
        </div>

        <div>
          <label
            htmlFor="asesor-email"
            className="mb-2 block text-base font-semibold text-ink-primary"
          >
            Correo Electrónico*
          </label>
          <input
            id="asesor-email"
            name="Email Address"
            type="email"
            required
            placeholder="Escribe tu correo"
            className="indomo-focus-ring w-full rounded-xl border border-black/10 bg-black/[0.03] px-4 py-3.5 text-base text-ink-primary placeholder:text-ink-muted/70"
          />
        </div>

        <div>
          <label
            htmlFor="asesor-phone"
            className="mb-2 block text-base font-semibold text-ink-primary"
          >
            Teléfono*
          </label>
          <input
            id="asesor-phone"
            name="Teléfono"
            type="tel"
            required
            placeholder="Escribe tu número"
            className="indomo-focus-ring w-full rounded-xl border border-black/10 bg-black/[0.03] px-4 py-3.5 text-base text-ink-primary placeholder:text-ink-muted/70"
          />
        </div>

        <div>
          <label
            htmlFor="asesor-message"
            className="mb-2 block text-base font-semibold text-ink-primary"
          >
            Mensaje*
          </label>
          <textarea
            id="asesor-message"
            name="Message"
            required
            rows={4}
            placeholder="Escribe tu mensaje"
            className="indomo-focus-ring w-full resize-y rounded-xl border border-black/10 bg-black/[0.03] px-4 py-3.5 text-base text-ink-primary placeholder:text-ink-muted/70"
          />
        </div>

        <button
          type="submit"
          className="indomo-focus-ring w-full cursor-pointer rounded-xl bg-surface-charcoal px-6 py-4 text-sm font-semibold text-ink-inverse transition-colors hover:bg-surface-charcoal/90"
        >
          Enviar
        </button>

        {notice ? (
          <p
            role="status"
            className="rounded-xl border border-brand-primary/25 bg-surface-tint-soft px-4 py-3 text-sm text-ink-primary"
          >
            {notice}
          </p>
        ) : null}
      </div>
    </form>
  );
}
