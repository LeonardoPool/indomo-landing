"use client";

import Link from "next/link";
import { IndomoLogoVertical } from "@/components/icons/IndomoLogos";
import {
  LocationPinIcon,
  MailIcon,
  PhoneSolidIcon,
} from "@/components/icons/IndomoIcons";
import {
  FacebookIcon,
  InstagramIcon,
  TiktokIcon,
  YoutubeIcon,
} from "@/components/icons/SocialIcons";
import { FOOTER_SECTIONS, SITE_CONTACT, SOCIAL_LINKS } from "@/data/site";

function renderSocialIcon(name: (typeof SOCIAL_LINKS)[number]["name"]) {
  switch (name) {
    case "Facebook":
      return <FacebookIcon />;
    case "Instagram":
      return <InstagramIcon />;
    case "TikTok":
      return <TiktokIcon />;
    case "YouTube":
      return <YoutubeIcon />;
  }
}

export function Footer() {
  return (
    <footer className="bg-surface-black text-ink-inverse">
      <div className="indomo-container py-12 lg:py-[50px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Logo + Contact details */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div>
              <Link
                href="/"
                className="indomo-focus-ring inline-block rounded-sm"
                aria-label="INDOMO — Ir al inicio"
              >
                <IndomoLogoVertical />
              </Link>
            </div>

            <div className="flex flex-col gap-5 text-sm leading-relaxed text-[#E3E8EF] sm:text-base">
              <a
                href={SITE_CONTACT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="indomo-focus-ring inline-flex items-start gap-3.5 rounded-sm transition-opacity hover:opacity-80"
              >
                <LocationPinIcon className="mt-1 shrink-0 text-[#E3E8EF]" />
                <span>
                  {SITE_CONTACT.addressLines[0]}
                  <br />
                  {SITE_CONTACT.addressLines[1]}
                </span>
              </a>

              <a
                href={SITE_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="indomo-focus-ring inline-flex items-center gap-3.5 rounded-sm transition-opacity hover:opacity-80"
              >
                <PhoneSolidIcon className="shrink-0 text-[#E3E8EF]" />
                <span>{SITE_CONTACT.phoneDisplay}</span>
              </a>

              <a
                href={SITE_CONTACT.emailHref}
                className="indomo-focus-ring inline-flex items-center gap-3.5 rounded-sm transition-opacity hover:opacity-80"
              >
                <MailIcon className="shrink-0 text-[#E3E8EF]" />
                <span>{SITE_CONTACT.email}</span>
              </a>
            </div>
          </div>

          {/* Right columns: Sections + Social + Visual-only Newsletter */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:col-span-7">
            {/* Secciones */}
            <div>
              <h2 className="mb-5 text-base font-semibold text-ink-inverse">
                Secciones
              </h2>
              <ul className="flex flex-col gap-3 text-sm sm:text-base">
                {FOOTER_SECTIONS.map((item) => (
                  <li key={item.label}>
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="indomo-focus-ring rounded-sm text-[#E3E8EF] transition-opacity hover:opacity-75"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <span
                        aria-disabled="true"
                        title="Destino pendiente de validación"
                        className="cursor-default text-[#E3E8EF]/70"
                      >
                        {item.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contacto, Redes y Newsletter (solo UI visual) */}
            <div className="flex flex-col justify-between gap-8">
              <div>
                <h2 className="mb-4 text-base font-semibold text-ink-inverse">
                  Contacto
                </h2>
                <div className="mb-8 flex items-center gap-4">
                  {SOCIAL_LINKS.map((social) =>
                    social.href ? (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        className="indomo-focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-ink-inverse transition-colors hover:bg-white/20"
                      >
                        {renderSocialIcon(social.name)}
                      </a>
                    ) : (
                      <span
                        key={social.name}
                        aria-label={`${social.name} (pendiente)`}
                        aria-disabled="true"
                        title="Enlace pendiente de validación"
                        className="inline-flex h-10 w-10 cursor-default items-center justify-center rounded-full bg-white/5 text-ink-inverse/50"
                      >
                        {renderSocialIcon(social.name)}
                      </span>
                    ),
                  )}
                </div>

                <h3 className="mb-2 text-base font-semibold text-ink-inverse">
                  Envíanos un mensaje
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-[#E3E8EF]/80">
                  Recibe información sobre nuestros nuevos desarrollos y
                  oportunidades de inversión
                </p>

                {/* Interfaz exclusivamente visual: no envía correos ni simula éxito */}
                <form
                  onSubmit={(event) => event.preventDefault()}
                  className="flex flex-col gap-3 sm:flex-row"
                  aria-label="Suscripción informativa (solo interfaz visual)"
                >
                  <label htmlFor="indomo-newsletter-email" className="sr-only">
                    Correo electrónico
                  </label>
                  <input
                    id="indomo-newsletter-email"
                    type="email"
                    placeholder="Correo electrónico"
                    autoComplete="email"
                    className="indomo-focus-ring h-11 w-full rounded-[var(--indomo-radius-control)] border border-white/15 bg-white/10 px-4 text-sm text-ink-inverse placeholder:text-white/50"
                  />
                  <button
                    type="submit"
                    className="indomo-focus-ring h-11 shrink-0 rounded-[var(--indomo-radius-control)] bg-surface-white px-6 text-sm font-medium text-ink-primary transition-colors hover:bg-white/90"
                  >
                    Enviar
                  </button>
                </form>
              </div>

              <p className="text-xs text-[#E3E8EF]/65 sm:text-sm">
                {SITE_CONTACT.copyright}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
