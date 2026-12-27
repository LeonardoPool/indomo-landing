/**
 * Centralized site metadata, contact info, social links, and navigation state.
 *
 * Navigation items and legal/social links whose final destinations are still
 * pending validation are explicitly marked with `href: null` so users are not
 * routed to broken or assumed URLs.
 */

export interface NavItem {
  label: string;
  href: string | null;
  pendingRoute?: string;
}

export interface SocialItem {
  name: "Facebook" | "Instagram" | "TikTok" | "YouTube";
  href: string | null;
}

export const SITE_CONTACT = {
  address: "Calle 47 330 a por 50 y 52 Benito Juárez Norte 97119",
  addressLines: ["Calle 47 330 a por 50 y 52 Benito", "Juárez Norte 97119"] as const,
  mapsUrl: "https://maps.app.goo.gl/yBjo2dCjJEHVtrSm8",
  phoneDisplay: "999 277 8110",
  whatsappUrl: "https://walink.co/5mk5ce",
  email: "ventas@indomo.com",
  emailHref: "mailto:ventas@indomo.com",
  copyright: "2025 Indomo. All rights reserved.",
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Nosotros", href: "/nosotros" },
  { label: "Desarrollos", href: null, pendingRoute: "/desarrollos" },
  { label: "Asesores", href: null, pendingRoute: "/asesores" },
  { label: "Noticias", href: null, pendingRoute: "/noticias" },
];

export const FOOTER_SECTIONS: readonly NavItem[] = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Desarrollos", href: null, pendingRoute: "/desarrollos" },
  { label: "Asesores", href: null, pendingRoute: "/asesores" },
  { label: "Contacto", href: null, pendingRoute: "/contact" },
  { label: "Aviso de privacidad", href: null },
  { label: "Términos y condiciones", href: null },
];

export const SOCIAL_LINKS: readonly SocialItem[] = [
  { name: "Facebook", href: "https://www.facebook.com/INDOMODESARROLLOS" },
  { name: "Instagram", href: "https://www.instagram.com/indomo.mx/" },
  { name: "TikTok", href: null },
  { name: "YouTube", href: null },
];
