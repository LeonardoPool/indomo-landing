import { MEDIA_ASSETS } from "@/lib/constants";

export interface ProjectItem {
  id: string;
  slug?: string;
  title: string;
  badge: string;
  description?: string;
  lotsCount?: string;
  lotsLabel?: string;
  ctaLabel?: string;
  imageUrl: string;
  imageAlt: string;
  href: string | null;
  pendingRoute?: string;
  featuredTall?: boolean;
}

/**
 * 3 proyectos destacados en Home (`/`), conservando sus textos, badges y conteo de lotes.
 */
export const FEATURED_PROJECTS: readonly ProjectItem[] = [
  {
    id: "salina-oasis",
    slug: "salina",
    title: "Salina Oasis",
    badge: "Nuevo",
    description:
      "En el Mar Caribe, se encuentra Cancún, un paraíso moderno que redefine la esencia del lujo tropical.",
    lotsLabel: "Lotes",
    lotsCount: "342",
    imageUrl: MEDIA_ASSETS.home.projectSalina,
    imageAlt: "Desarrollo residencial Salina Oasis en el Caribe Mexicano",
    href: "/desarrollos/salina",
    featuredTall: true,
  },
  {
    id: "solha",
    slug: "solha",
    title: "Solhá",
    badge: "Nuevo",
    description:
      "Un refugio donde la tierra y el mar se encuentran en perfecta armonía.",
    lotsLabel: "Lotes",
    lotsCount: "167",
    imageUrl: MEDIA_ASSETS.home.projectSolha,
    imageAlt: "Desarrollo residencial Solhá",
    href: "/desarrollos/solha",
  },
  {
    id: "salvara",
    title: "Salvara",
    badge: "Próximamente",
    imageUrl: MEDIA_ASSETS.home.projectSalvara,
    imageAlt: "Próximo desarrollo Salvara de INDOMO",
    href: null,
  },
];

/**
 * Catálogo completo de 7 desarrollos en `/desarrollos`, fiel al orden y textos
 * verificados en https://trusting-moments-439066.framer.app/desarrollos.
 */
export const CATALOG_PROJECTS: readonly ProjectItem[] = [
  {
    id: "salina-oasis",
    slug: "salina",
    title: "Salina oasis",
    badge: "Lotes disponibles",
    description: "Naturaleza y crecimiento a minutos de la ciudad",
    ctaLabel: "Ver proyecto",
    imageUrl: MEDIA_ASSETS.home.projectSalina,
    imageAlt: "Desarrollo residencial Salina Oasis",
    href: "/desarrollos/salina",
  },
  {
    id: "solha",
    slug: "solha",
    title: "Solhá",
    badge: "Lotes disponibles",
    description: "Inversión inteligente en una zona con alta proyección.",
    ctaLabel: "Ver proyecto",
    imageUrl: MEDIA_ASSETS.home.projectSolha,
    imageAlt: "Desarrollo residencial Solhá",
    href: "/desarrollos/solha",
  },
  {
    id: "martell",
    slug: "martell",
    title: "Martell",
    badge: "Lotes disponibles",
    description:
      "Donde la modernidad convive con la naturaleza, la seguridad y la calidad de vida",
    ctaLabel: "Ver proyecto",
    imageUrl: MEDIA_ASSETS.desarrollos.martell,
    imageAlt: "Desarrollo residencial Martell",
    href: "/desarrollos/martell",
  },
  {
    id: "suno",
    slug: "suno",
    title: "Suno",
    badge: "Departamentos disponibles",
    description: "El primer Residence Club de lujo frente al mar en Yucatán",
    ctaLabel: "Ver proyecto",
    imageUrl: MEDIA_ASSETS.desarrollos.suno,
    imageAlt: "Desarrollo residencial Suno frente al mar en Yucatán",
    href: "/desarrollos/suno",
  },
  {
    id: "lakuun",
    slug: "lakuun",
    title: "Lakuun",
    badge: "Lotes disponibles",
    description: "Un espacio diseñado para disfrutar cada día",
    ctaLabel: "Ver proyecto",
    imageUrl: MEDIA_ASSETS.desarrollos.lakuun,
    imageAlt: "Desarrollo residencial Lakuun",
    href: "/desarrollos/lakuun",
  },
  {
    id: "monarca",
    slug: "monarca",
    title: "Monarca",
    badge: "Departamentos disponibles",
    description: "Departamentos premium en Temozón Norte",
    ctaLabel: "Ver proyecto",
    imageUrl: MEDIA_ASSETS.desarrollos.monarca,
    imageAlt: "Departamentos premium Monarca en Temozón Norte",
    href: "/desarrollos/monarca",
  },
  {
    id: "salvara",
    title: "Salvara",
    badge: "Próximamente",
    description: "Diseño urbano pensado para el futuro.",
    imageUrl: MEDIA_ASSETS.home.projectSalvara,
    imageAlt: "Próximo desarrollo Salvara de INDOMO",
    href: null,
  },
];
