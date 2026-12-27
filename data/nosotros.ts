import type { RevealDirection } from "@/components/animations/Reveal";

export interface ValueCardItem {
  id: string;
  title: string;
  description: string;
  icon: "handshake" | "star" | "map" | "chart";
  revealDirection: RevealDirection;
}

export interface StatCounterItem {
  id: string;
  label: string;
  /**
   * Preserved verbatim from the Framer export.
   * Items marked `pendingValidation: true` had `+0` in the static capture.
   */
  value: string;
  description: string;
  pendingValidation?: boolean;
}

export const NOSOTROS_VALUES: readonly ValueCardItem[] = [
  {
    id: "trato-humano",
    title: "Trato humano",
    description: "Cercanía y compromiso en cada paso.",
    icon: "handshake",
    revealDirection: "right",
  },
  {
    id: "transparencia",
    title: "Transparencia",
    description: "Decisiones claras, procesos honestos.",
    icon: "star",
    revealDirection: "up",
  },
  {
    id: "ubicaciones",
    title: "Ubicaciones privilegiadas",
    description: "Crecemos donde México está creciendo.",
    icon: "map",
    revealDirection: "up",
  },
  {
    id: "roi",
    title: "Proyectos con ROI comprobable",
    description: "Cada desarrollo, una oportunidad tangible.",
    icon: "chart",
    revealDirection: "left",
  },
];

export const NOSOTROS_STATS: readonly StatCounterItem[] = [
  {
    id: "proyectos",
    label: "Proyectos",
    value: "+0",
    description: "Desarrollos inmobiliarios realizados con éxito.",
    pendingValidation: true,
  },
  {
    id: "metros-cuadrados",
    label: "Metros cuadrados",
    value: "+48,000",
    description: "Superficie total construida en proyectos residenciales.",
  },
  {
    id: "anos-experiencia",
    label: "Años de experiencia",
    value: "+0",
    description:
      "Años de trayectoria continua en el mercado inmobiliario del sureste..",
    pendingValidation: true,
  },
];
