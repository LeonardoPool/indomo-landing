import { MEDIA_ASSETS } from "@/lib/constants";

export interface ProjectItem {
  id: string;
  title: string;
  badge: string;
  description?: string;
  lotsCount?: string;
  lotsLabel?: string;
  imageUrl: string;
  imageAlt: string;
  href: string | null;
  pendingRoute?: string;
  featuredTall?: boolean;
}

export const FEATURED_PROJECTS: readonly ProjectItem[] = [
  {
    id: "salina-oasis",
    title: "Salina Oasis",
    badge: "Nuevo",
    description:
      "En el Mar Caribe, se encuentra Cancún, un paraíso moderno que redefine la esencia del lujo tropical.",
    lotsLabel: "Lotes",
    lotsCount: "342",
    imageUrl: MEDIA_ASSETS.home.projectSalina,
    imageAlt: "Desarrollo residencial Salina Oasis en el Caribe Mexicano",
    href: null,
    pendingRoute: "/desarrollos/salina",
    featuredTall: true,
  },
  {
    id: "solha",
    title: "Solhá",
    badge: "Nuevo",
    description:
      "Un refugio donde la tierra y el mar se encuentran en perfecta armonía.",
    lotsLabel: "Lotes",
    lotsCount: "167",
    imageUrl: MEDIA_ASSETS.home.projectSolha,
    imageAlt: "Desarrollo residencial Solhá",
    href: null,
    pendingRoute: "/desarrollos/solha",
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
