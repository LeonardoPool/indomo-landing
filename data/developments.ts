import { FEATURED_PROJECTS, type ProjectItem } from "@/data/projects";
import { MEDIA_ASSETS } from "@/lib/constants";

export type DevelopmentSlug =
  | "solha"
  | "salina"
  | "martell"
  | "suno"
  | "lakuun"
  | "monarca";

export type DevelopmentFeatureIcon =
  | "bank"
  | "chart"
  | "plant"
  | "sun"
  | "house"
  | "car"
  | "globe"
  | "security"
  | "park"
  | "sparkles"
  | "signature"
  | "sun-full"
  | "archive"
  | "pool"
  | "buildings";

export interface DevelopmentFeature {
  title: string;
  description: string;
  icon?: DevelopmentFeatureIcon;
}

export interface DevelopmentGallerySlide {
  url: string;
  alt: string;
}

export interface DevelopmentData {
  slug: DevelopmentSlug;
  seo: {
    title: string;
    description: string;
  };
  hero: {
    title: string;
    subtitle: string;
    description: string;
    videoUrl: string;
    posterUrl: string | null;
    websiteCta?: {
      label: string;
      href: string | null;
    } | null;
  };
  identity: {
    logoUrl: string;
    logoAlt: string;
    logoWidth: number;
    logoHeight: number;
    introText: string;
  };
  featuresLayout: "three-plus-two" | "three-plus-three";
  features: readonly DevelopmentFeature[];
  gallery: readonly DevelopmentGallerySlide[];
  plusvalia: {
    heading: string;
    googleMaps: {
      title: string;
      ctaLabel: string;
      href: string;
    };
    masterPlan?: {
      title: string;
      ctaLabel?: string;
      href: string | null;
    } | null;
  };
  recommended: readonly ProjectItem[];
}

const salinaProject = FEATURED_PROJECTS.find((p) => p.id === "salina-oasis")!;

export const SOLHA_DEVELOPMENT: DevelopmentData = {
  slug: "solha",
  seo: {
    title: "Solhá",
    description:
      "Solhá es un desarrollo inspirado en la calma, la belleza y la pureza del entorno natural de Dzidzantún, Yucatán.",
  },
  hero: {
    title: "Solhá",
    subtitle: "Naturaleza y crecimiento a minutos de la ciudad.",
    description:
      "Solhá es un desarrollo inspirado en la calma, la belleza y la pureza del entorno natural de Dzidzantún, Yucatán, un lugar donde cada amanecer invita a reconectar con lo esencial.",
    videoUrl: MEDIA_ASSETS.home.heroVideo,
    posterUrl:
      "https://framerusercontent.com/images/ZHIo0bkp4Mmxp1VUTMpOEvVYHc.png?width=1913&height=980",
    websiteCta: {
      label: "Ir al sitio web",
      href: null,
    },
  },
  identity: {
    logoUrl:
      "https://framerusercontent.com/images/2y4ZYOCIL5BS0LBAICKTaN0Eyg.png?width=438&height=160",
    logoAlt: "SOLHÁ Residencial",
    logoWidth: 286,
    logoHeight: 103,
    introText:
      "Aquí el tiempo transcurre distinto: el viento, la arena y el sonido del mar se convierten en la banda sonora de una vida más plena ya que nos encontramos a minutos de las playas más bellas del estado.",
  },
  featuresLayout: "three-plus-two",
  features: [
    {
      title: "Certeza Jurídica",
      description:
        "Tu inversión segura, con documentos en regla y respaldo legal.",
      icon: "bank",
    },
    {
      title: "Alta Plusvalía",
      description:
        "Zona en constante crecimiento, ideal para hacer crecer tu patrimonio.",
      icon: "chart",
    },
    {
      title: "A pocos minutos de la costa yucateca",
      description:
        "Espacios funcionales y accesibles para construir o invertir.",
      icon: "plant",
    },
    {
      title: "A pocos minutos de Zona Hotelera",
      description:
        "A solo unos minutos del mar y con un acceso cómodo desde Mérida, Dzidzantún se consolida como una de las joyas emergentes de la costa yucateca.",
      icon: "sun",
    },
    {
      title: "Zona Residencial y de alto rendimiento urbano",
      description:
        "Entorno planificado, con servicios y excelente conectividad.",
      icon: "house",
    },
  ],
  gallery: [
    {
      url: "https://framerusercontent.com/images/jGysfHDGrIfYUC5IN7F9pOvI.webp?scale-down-to=2048&width=2714&height=1619",
      alt: "Vista aérea de Solhá Residencial en Dzidzantún, Yucatán",
    },
    {
      url: "https://framerusercontent.com/images/qYuUBICwQLP8JEZBzgucbRFWE.jpg?scale-down-to=2048&width=3877&height=2908",
      alt: "Entorno costero y natural cercano a Solhá Residencial",
    },
  ],
  plusvalia: {
    heading: "Un Lugar De Alta Plusvalía",
    googleMaps: {
      title: "Google maps",
      ctaLabel: "Ver ubicación",
      href: "https://maps.app.goo.gl/GA7qdZkXTbM1nRBQ6",
    },
    masterPlan: {
      title: "Master Plan",
      ctaLabel: "Ver cotizador",
      href: "https://solha.mx/cotizador",
    },
  },
  recommended: [
    {
      id: salinaProject.id,
      slug: salinaProject.slug,
      title: salinaProject.title,
      badge: salinaProject.badge,
      description: salinaProject.description,
      imageUrl: salinaProject.imageUrl,
      imageAlt: salinaProject.imageAlt,
      href: salinaProject.href,
    },
    {
      id: "martell",
      slug: "martell",
      title: "Martell",
      badge: "Nuevo",
      description:
        "Donde la modernidad convive con la naturaleza, la seguridad y la calidad de vida",
      imageUrl: MEDIA_ASSETS.desarrollos.martell,
      imageAlt: "Desarrollo residencial Martell",
      href: "/desarrollos/martell",
    },
  ],
};

const solhaProject = FEATURED_PROJECTS.find((p) => p.id === "solha")!;
const salvaraProject = FEATURED_PROJECTS.find((p) => p.id === "salvara")!;

export const SALINA_DEVELOPMENT: DevelopmentData = {
  slug: "salina",
  seo: {
    title: "Salina Oasis",
    description:
      "Reconocido como uno de los destinos imperdibles a nivel mundial, este rincón del Caribe Mexicano fusiona paisajes naturales de ensueño, una vibrante herencia cultural y un sofisticado servicio turístico que cautiva a viajeros de los cinco continentes.",
  },
  hero: {
    title: "Salina Oasis",
    subtitle: "Naturaleza y crecimiento a minutos de la ciudad.",
    description:
      "Reconocido como uno de los destinos imperdibles a nivel mundial, este rincón del Caribe Mexicano fusiona paisajes naturales de ensueño, una vibrante herencia cultural y un sofisticado servicio turístico que cautiva a viajeros de los cinco continentes.",
    videoUrl:
      "https://cdn.pixabay.com/video/2016/07/26/4006-176282263_large.mp4",
    posterUrl:
      "https://framerusercontent.com/images/UTF6UZSqjjncDqtPkMsiqcqBwDo.webp?width=2592&height=1406",
    websiteCta: {
      label: "Ir al sitio web",
      href: null,
    },
  },
  identity: {
    logoUrl:
      "https://framerusercontent.com/images/iCcpzEwzZ7CjRhU7M978pDYJSKc.png?scale-down-to=512&width=556&height=96",
    logoAlt: "Salina Oasis",
    logoWidth: 401,
    logoHeight: 105,
    introText:
      "Salina Oasis es uno de los desarrollos más importantes del sureste mexicano, a tan solo unos minutos de la zona hotelera, es el lugar ideal para poder invertir y hacer crecer tu dinero.",
  },
  featuresLayout: "three-plus-three",
  features: [
    {
      title: "Certeza Jurídica",
      description:
        "Tu inversión segura, con documentos en regla y respaldo legal.",
      icon: "bank",
    },
    {
      title: "Alta Plusvalía",
      description:
        "Zona en constante crecimiento, ideal para hacer crecer tu patrimonio.",
      icon: "chart",
    },
    {
      title: "Terrenos desde 129.50 m2",
      description: "Espacios funcionales y accesibles para construir o invertir.",
      icon: "plant",
    },
    {
      title: "A pocos minutos de Zona Hotelera",
      description:
        "Ubicación privilegiada cerca de playas, comercios y centros turísticos.",
      icon: "sun",
    },
    {
      title: "Zona Residencial y de alto rendimiento urbano",
      description:
        "Entorno planificado, con servicios y excelente conectividad.",
      icon: "house",
    },
    {
      title: "Calles pavimentadas y energía eléctrica",
      description:
        "Servicios listos para construir y habitar con total comodidad y funcionalidad.",
      icon: "car",
    },
  ],
  gallery: [
    {
      url: "https://framerusercontent.com/images/tHlGXBiAfeclnN3EU4Sr1lbMY.webp?scale-down-to=2048&width=3840&height=2160",
      alt: "Vista panorámica de Salina Oasis",
    },
  ],
  plusvalia: {
    heading: "Un Lugar De Alta Plusvalía",
    googleMaps: {
      title: "Google maps",
      ctaLabel: "Ver ubicación",
      href: "https://maps.app.goo.gl/KSib3cpnadujzPTM9",
    },
    masterPlan: {
      title: "Master Plan",
      ctaLabel: "Ver cotizador",
      href: "https://www.salinaoasis.com/#masterplan",
    },
  },
  recommended: [
    {
      id: solhaProject.id,
      slug: solhaProject.slug,
      title: solhaProject.title,
      badge: "Nuevo",
      description: solhaProject.description,
      imageUrl: solhaProject.imageUrl,
      imageAlt: solhaProject.imageAlt,
      href: "/desarrollos/solha",
    },
    {
      id: "savana",
      title: "Savana",
      badge: "Próximamente",
      imageUrl: salvaraProject.imageUrl,
      imageAlt: "Próximo desarrollo Savana de INDOMO",
      href: null,
    },
  ],
};

export const MARTELL_DEVELOPMENT: DevelopmentData = {
  slug: "martell",
  seo: {
    title: "Martell",
    description:
      "Un lugar donde la modernidad convive con la naturaleza, la seguridad y la calidad de vida que hacen de Yucatán uno de los mejores destinos para vivir en México.",
  },
  hero: {
    title: "Martell",
    subtitle: "Modernidad, seguridad y calidad de vida",
    description:
      "Un lugar donde la modernidad convive con la naturaleza, la seguridad y la calidad de vida que hacen de Yucatán uno de los mejores destinos para vivir en México.",
    videoUrl:
      "https://cdn.pixabay.com/video/2023/03/01/152740-803732906_small.mp4",
    posterUrl: null,
    websiteCta: null,
  },
  identity: {
    logoUrl:
      "https://framerusercontent.com/images/dxD8DUG8CE4W00aGdZAZGg4973g.webp?width=406&height=111",
    logoAlt: "Martell",
    logoWidth: 325,
    logoHeight: 85,
    introText:
      "Salina Oasis es uno de los desarrollos más importantes del sureste mexicano, a tan solo unos minutos de la zona hotelera, es el lugar ideal para poder invertir y hacer crecer tu dinero.",
  },
  featuresLayout: "three-plus-three",
  features: [
    {
      title: "Certeza Jurídica",
      description:
        "Tu inversión segura, con documentos en regla y respaldo legal.",
      icon: "bank",
    },
    {
      title: "Alta Plusvalía",
      description:
        "Zona en constante crecimiento, ideal para hacer crecer tu patrimonio.",
      icon: "chart",
    },
    {
      title: "Cerca de la playa",
      description:
        "A solo unos minutos de Progreso, disfruta de la cercanía perfecta entre la playa y la ciudad.",
      icon: "globe",
    },
    {
      title: "Seguridad 24/7",
      description:
        "Vigilancia permanente que controla el acceso al desarrollo, brindándote tranquilidad y un entorno seguro para vivir.",
      icon: "security",
    },
    {
      title: "Casa club",
      description:
        "Casa club equipada con todo lo necesario para disfrutar una vida cómoda, exclusiva y llena de experiencias.",
      icon: "house",
    },
    {
      title: "Parques y áreas verdes",
      description:
        "Cuatro parques distribuidos estratégicamente en todo el desarrollo para que siempre tengas un espacio verde cerca.",
      icon: "park",
    },
  ],
  gallery: [
    {
      url: "https://framerusercontent.com/images/ccC0RmitbNBQge7fwmgr8tLPg7c.webp?scale-down-to=2048&width=3840&height=2160",
      alt: "Martell — vista del desarrollo 1",
    },
    {
      url: "https://framerusercontent.com/images/Bv4L14biyfsTZvm0XdCkIRd4tE.webp?scale-down-to=2048&width=3840&height=2160",
      alt: "Martell — vista del desarrollo 2",
    },
    {
      url: "https://framerusercontent.com/images/7qTKJAJDPZyR1KFPGohoEGVFco.webp?scale-down-to=2048&width=3840&height=2160",
      alt: "Martell — vista del desarrollo 3",
    },
    {
      url: "https://framerusercontent.com/images/aARJg4KByZ03LZwlQKdtdZ7XYXg.webp?scale-down-to=2048&width=3840&height=2160",
      alt: "Martell — vista del desarrollo 4",
    },
    {
      url: "https://framerusercontent.com/images/5J7mUrhZ1BSqVoplucW7kVI20.webp?scale-down-to=2048&width=3840&height=2160",
      alt: "Martell — vista del desarrollo 5",
    },
    {
      url: "https://framerusercontent.com/images/UsjTMAbq3IBC0XIovsAZC3VW9Q.webp?scale-down-to=2048&width=3840&height=2880",
      alt: "Martell — vista del desarrollo 6",
    },
    {
      url: "https://framerusercontent.com/images/wBKxCFLVZDKLvM8EVJ18VoJ5E0.webp?scale-down-to=2048&width=3840&height=2160",
      alt: "Martell — vista del desarrollo 7",
    },
    {
      url: "https://framerusercontent.com/images/2ULWuWpL9aGPfq6PkNX1d4Xc.webp?scale-down-to=2048&width=3840&height=2160",
      alt: "Martell — vista del desarrollo 8",
    },
    {
      url: "https://framerusercontent.com/images/rpcPpnMVx6TWQYQcoMpaA5QEDY.webp?scale-down-to=2048&width=3840&height=2160",
      alt: "Martell — vista del desarrollo 9",
    },
    {
      url: "https://framerusercontent.com/images/9kOMbdetTGo2Waf3DKgyVsX1w.webp?scale-down-to=2048&width=3840&height=2160",
      alt: "Martell — vista del desarrollo 10",
    },
    {
      url: "https://framerusercontent.com/images/JCD5Ne9SNlyOlOMbLyLjF86aQew.webp?scale-down-to=2048&width=3840&height=2160",
      alt: "Martell — vista del desarrollo 11",
    },
    {
      url: "https://framerusercontent.com/images/8vShdAu18eNzrRGENqXVloYC32M.webp?scale-down-to=2048&width=3840&height=2160",
      alt: "Martell — vista del desarrollo 12",
    },
    {
      url: "https://framerusercontent.com/images/sRHNAuSmhuNNYH9CgBCwludyAx0.webp?scale-down-to=2048&width=3840&height=2160",
      alt: "Martell — vista del desarrollo 13",
    },
  ],
  plusvalia: {
    heading: "Un Lugar De Alta Plusvalía",
    googleMaps: {
      title: "Google maps",
      ctaLabel: "Ver ubicación",
      href: "https://maps.app.goo.gl/BjRSHseqNyD4yZjK8",
    },
    masterPlan: {
      title: "Master Plan",
      href: null,
    },
  },
  recommended: [
    {
      id: solhaProject.id,
      slug: solhaProject.slug,
      title: solhaProject.title,
      badge: "Nuevo",
      description: solhaProject.description,
      lotsLabel: "Lotes",
      lotsCount: "167",
      imageUrl: solhaProject.imageUrl,
      imageAlt: solhaProject.imageAlt,
      href: "/desarrollos/solha",
    },
    {
      id: "suno",
      slug: "suno",
      title: "Suno",
      badge: "Departamentos disponibles",
      description: "El primer Residence Club de lujo frente al mar en Yucatán",
      imageUrl: MEDIA_ASSETS.desarrollos.suno,
      imageAlt: "Desarrollo residencial Suno frente al mar en Yucatán",
      href: "/desarrollos/suno",
    },
  ],
};

export const SUNO_DEVELOPMENT: DevelopmentData = {
  slug: "suno",
  seo: {
    title: "Suno",
    description:
      "Vive el nuevo lenguaje de la propiedad vacacional en Suno Residence Club: un enclave privado en San Bruno donde familias afines comparten elegantes residencias frente al mar y disfrutan un estilo de vida sofisticado, relajado y sin complicaciones.",
  },
  hero: {
    title: "Suno",
    subtitle: "Más que una casa de playa. Un estilo de vida.",
    description:
      "Vive el nuevo lenguaje de la propiedad vacacional en Suno Residence Club: un enclave privado en San Bruno donde familias afines comparten elegantes residencias frente al mar y disfrutan un estilo de vida sofisticado, relajado y sin complicaciones.",
    videoUrl:
      "https://cdn.pixabay.com/video/2023/10/22/186115-877653483_small.mp4",
    posterUrl: null,
    websiteCta: null,
  },
  identity: {
    logoUrl:
      "https://framerusercontent.com/images/BpAIoUQqsAAFvEpZAjpWM9HG1fo.png?scale-down-to=512&width=2304&height=737",
    logoAlt: "Suno Residence Club",
    logoWidth: 325,
    logoHeight: 85,
    introText:
      "Suno es el primer club residencial vacacional de lujo en Yucatán, diseñado para redefinir lo que significa tener una propiedad frente al mar. Aquí no compras semanas: inviertes en un patrimonio real, con escritura, flexibilidad y beneficios globales.",
  },
  featuresLayout: "three-plus-three",
  features: [
    {
      title: "Certeza Jurídica",
      description:
        "Tu inversión segura, con documentos en regla y respaldo legal.",
      icon: "bank",
    },
    {
      title: "Alta Plusvalía",
      description:
        "Zona en constante crecimiento, ideal para hacer crecer tu patrimonio.",
      icon: "chart",
    },
    {
      title: "Patrimonio Real",
      description:
        "A solo unos minutos de Progreso, disfruta de la cercanía perfecta entre la playa y la ciudad.",
      icon: "house",
    },
    {
      title: "Limpieza incluida",
      description:
        "Residencias impecables al llegar, durante tu estancia y al partir.",
      icon: "sparkles",
    },
    {
      title: "Membresía Elite Alliance",
      description:
        "Intercambio de estancias en más de 120 propiedades exclusivas alrededor del mundo.",
      icon: "signature",
    },
    {
      title: "Ubicación privilegiada",
      description:
        "Suno Residence Club se encuentra en San Bruno, Yucatán, a solo una hora de Mérida y a minutos de las playas vírgenes de la Costa Esmeralda.",
      icon: "sun-full",
    },
  ],
  gallery: [
    {
      url: "https://framerusercontent.com/images/wxUfxv0LvjykvOfQBrOWknQsySg.webp?width=1600&height=1200",
      alt: "Suno Residence Club — vista 1",
    },
    {
      url: "https://framerusercontent.com/images/jcFKdu3Xd4WzUfTeMy9ZFtOTBo.webp?width=1600&height=900",
      alt: "Suno Residence Club — vista 2",
    },
    {
      url: "https://framerusercontent.com/images/1rXopNHCvC7buUSfGt6C4hwyck.webp?width=1279&height=1600",
      alt: "Suno Residence Club — vista 3",
    },
    {
      url: "https://framerusercontent.com/images/H20k0Rn9MSVOv3xjXQBoB5FAso.webp?width=1600&height=900",
      alt: "Suno Residence Club — vista 4",
    },
    {
      url: "https://framerusercontent.com/images/535aj9yRo9tvC1GIkBWOrLpKJ8.webp?width=1600&height=900",
      alt: "Suno Residence Club — vista 5",
    },
    {
      url: "https://framerusercontent.com/images/dPJGbBuHVVicxYgIFOjP7JA0p8U.webp?width=1600&height=900",
      alt: "Suno Residence Club — vista 6",
    },
    {
      url: "https://framerusercontent.com/images/PWI1pTpMMU5cFTd9XSpBbA9Xly0.webp?width=1600&height=900",
      alt: "Suno Residence Club — vista 7",
    },
    {
      url: "https://framerusercontent.com/images/N3Y5l1SVSa1KSzE0PxwpBRxMMQ.webp?width=1600&height=900",
      alt: "Suno Residence Club — vista 8",
    },
    {
      url: "https://framerusercontent.com/images/5hUcVMOoXgBG5wyoDv3RRkQms4.webp?width=1600&height=900",
      alt: "Suno Residence Club — vista 9",
    },
    {
      url: "https://framerusercontent.com/images/nHPBbOvErPW92fXfk4Ln3OGNw.webp?width=1600&height=900",
      alt: "Suno Residence Club — vista 10",
    },
    {
      url: "https://framerusercontent.com/images/u39ef9Kh9Z4HgGgj1iHbQFqo9kY.webp?width=1600&height=900",
      alt: "Suno Residence Club — vista 11",
    },
    {
      url: "https://framerusercontent.com/images/jSTTP2RRpQbmnQ5eI6Wu7mHHx0.webp?width=1600&height=900",
      alt: "Suno Residence Club — vista 12",
    },
    {
      url: "https://framerusercontent.com/images/gUD9Ru6m9RTBFbZVne5mT9Q4Ig.webp?width=1600&height=1600",
      alt: "Suno Residence Club — vista 13",
    },
  ],
  plusvalia: {
    heading: "Un Lugar De Alta Plusvalía",
    googleMaps: {
      title: "Google maps",
      ctaLabel: "Ver ubicación",
      href: "https://maps.app.goo.gl/RPGQzJ6dAeGDXvBq7",
    },
    masterPlan: null,
  },
  recommended: [
    {
      id: "martell",
      slug: "martell",
      title: "Martell",
      badge: "Lotes disponibles",
      description:
        "Donde la modernidad convive con la naturaleza, la seguridad y la calidad de vida",
      imageUrl: MEDIA_ASSETS.desarrollos.martell,
      imageAlt: "Desarrollo residencial Martell",
      href: "/desarrollos/martell",
    },
    {
      id: "lakuun",
      slug: "lakuun",
      title: "Lakuun",
      badge: "Lotes disponibles",
      description: "Un espacio diseñado para disfrutar cada día",
      imageUrl: MEDIA_ASSETS.desarrollos.lakuun,
      imageAlt: "Desarrollo residencial Lakuun",
      href: "/desarrollos/lakuun",
    },
  ],
};

export const LAKUUN_DEVELOPMENT: DevelopmentData = {
  slug: "lakuun",
  seo: {
    title: "Lakuun",
    description:
      "Un desarrollo residencial diseñado para quienes buscan tranquilidad, seguridad y una vida moderna en un entorno exclusivo.",
  },
  hero: {
    title: "Lakuun",
    subtitle: "Un espacio diseñado para disfrutar cada día",
    description:
      "Un desarrollo residencial diseñado para quienes buscan tranquilidad, seguridad y una vida moderna en un entorno exclusivo.",
    videoUrl: "https://cdn.pixabay.com/video/2024/12/29/249447_small.mp4",
    posterUrl:
      "https://framerusercontent.com/images/3Z998kZBkVYk8OUOkqvRsDgBKk.png?width=3588&height=2002",
    websiteCta: null,
  },
  identity: {
    logoUrl:
      "https://framerusercontent.com/images/wpJYclJKiPHFDdulr8QqL7yfNoI.svg?width=456&height=66",
    logoAlt: "Lakuun",
    logoWidth: 325,
    logoHeight: 85,
    introText:
      "LAKUUN es más que un desarrollo residencial: es una comunidad planeada para ofrecerte bienestar, comodidad y calidad de vida. Aquí cada espacio fue pensado para que tú y tu familia puedan disfrutar de áreas verdes, amenidades y un entorno seguro, sin renunciar a la conectividad con la ciudad.",
  },
  featuresLayout: "three-plus-three",
  features: [
    {
      title: "Certeza Jurídica",
      description:
        "Tu inversión segura, con documentos en regla y respaldo legal.",
      icon: "bank",
    },
    {
      title: "Alta Plusvalía",
      description:
        "Zona en constante crecimiento, ideal para hacer crecer tu patrimonio.",
      icon: "chart",
    },
    {
      title: "Cerca de la playa",
      description:
        "A solo unos minutos de la costa yucateca, disfruta de la cercanía perfecta entre la playa y la ciudad.",
      icon: "globe",
    },
    {
      title: "Seguridad",
      description:
        "LAKUUN cuenta con vigilancia y control de accesos, lo que garantiza un entorno seguro para tu familia y tu patrimonio.",
      icon: "security",
    },
    {
      title: "Casa club",
      description:
        "Casa club equipada con todo lo necesario para disfrutar una vida cómoda, exclusiva y llena de experiencias.",
      icon: "house",
    },
    {
      title: "3 Etapas",
      description:
        "El desarrollo se divide en etapa recreativa, familiar y deportiva, pensadas para que disfrutes cada día al máximo.",
      icon: "park",
    },
  ],
  gallery: [
    {
      url: "https://framerusercontent.com/images/i8c2JnOSrN6kRN8MYNGybJ6oQs.webp?scale-down-to=2048&width=3508&height=2480",
      alt: "Lakuun — vista del desarrollo 1",
    },
    {
      url: "https://framerusercontent.com/images/X2dMyG7OEkzYy57qZVXibEWlJu8.webp?scale-down-to=2048&width=3508&height=2480",
      alt: "Lakuun — vista del desarrollo 2",
    },
    {
      url: "https://framerusercontent.com/images/Peegjob7FG8FYSSeQ3t7tSSpBM.webp?scale-down-to=2048&width=3508&height=2480",
      alt: "Lakuun — vista del desarrollo 3",
    },
    {
      url: "https://framerusercontent.com/images/cu95REXLrMGud78XOGbFnxOUkU8.webp?scale-down-to=2048&width=3508&height=2480",
      alt: "Lakuun — vista del desarrollo 4",
    },
    {
      url: "https://framerusercontent.com/images/2d8CW0jajiipZPqX9Xa8dFCDmVY.webp?scale-down-to=2048&width=3508&height=2480",
      alt: "Lakuun — vista del desarrollo 5",
    },
    {
      url: "https://framerusercontent.com/images/0jh10gvlBmoezXnexEZieYceFKM.webp?scale-down-to=2048&width=3508&height=2480",
      alt: "Lakuun — vista del desarrollo 6",
    },
    {
      url: "https://framerusercontent.com/images/ncF9Tho9l74bClJ0bXA6W4dV1s.webp?scale-down-to=2048&width=3508&height=2480",
      alt: "Lakuun — vista del desarrollo 7",
    },
    {
      url: "https://framerusercontent.com/images/fRafd5dhqTxSI8nevtEWerZpk.webp?scale-down-to=2048&width=3508&height=2480",
      alt: "Lakuun — vista del desarrollo 8",
    },
    {
      url: "https://framerusercontent.com/images/xjikjVZWE0QaLIkWQAuKPXTGo.webp?scale-down-to=2048&width=3508&height=2480",
      alt: "Lakuun — vista del desarrollo 9",
    },
    {
      url: "https://framerusercontent.com/images/mGYiiZqYv3EUHsnI7haB6tM3I.webp?scale-down-to=2048&width=3508&height=2480",
      alt: "Lakuun — vista del desarrollo 10",
    },
    {
      url: "https://framerusercontent.com/images/fFIrBWEvoKnb95ydrR2Zf7Kl7rc.webp?scale-down-to=2048&width=3508&height=2480",
      alt: "Lakuun — vista del desarrollo 11",
    },
    {
      url: "https://framerusercontent.com/images/SutUKBMjGEszlkWaevjQANmPyI.webp?scale-down-to=2048&width=3508&height=2480",
      alt: "Lakuun — vista del desarrollo 12",
    },
    {
      url: "https://framerusercontent.com/images/xccWz4cGIMiYQX5CAn8G7jlzxs.webp?scale-down-to=2048&width=3508&height=2480",
      alt: "Lakuun — vista del desarrollo 13",
    },
  ],
  plusvalia: {
    heading: "Un Lugar De Alta Plusvalía",
    googleMaps: {
      title: "Google maps",
      ctaLabel: "Ver ubicación",
      href: "https://maps.app.goo.gl/QYFFub2vXMuXTCd56",
    },
    masterPlan: {
      title: "Master Plan",
      href: null,
    },
  },
  recommended: [
    {
      id: "suno",
      slug: "suno",
      title: "Suno",
      badge: "Departamentos disponibles",
      description: "El primer Residence Club de lujo frente al mar en Yucatán",
      imageUrl: MEDIA_ASSETS.desarrollos.suno,
      imageAlt: "Desarrollo residencial Suno frente al mar en Yucatán",
      href: "/desarrollos/suno",
    },
    {
      id: "monarca",
      slug: "monarca",
      title: "Monarca",
      badge: "Departamentos disponibles",
      description: "Departamentos premium en Temozón Norte",
      imageUrl: MEDIA_ASSETS.desarrollos.monarca,
      imageAlt: "Departamentos premium Monarca en Temozón Norte",
      href: "/desarrollos/monarca",
    },
  ],
};

export const MONARCA_DEVELOPMENT: DevelopmentData = {
  slug: "monarca",
  seo: {
    title: "Monarca",
    description:
      "Vive o invierte en una de las zonas con mayor plusvalía de Mérida. Departamentos de 1 y 2 habitaciones con diseño moderno, rooftop con alberca y ubicación privilegiada.",
  },
  hero: {
    title: "Monarca",
    subtitle: "Un espacio diseñado para disfrutar cada día",
    description:
      "Vive o invierte en una de las zonas con mayor plusvalía de Mérida. Departamentos de 1 y 2 habitaciones con diseño moderno, rooftop con alberca y ubicación privilegiada.",
    videoUrl:
      "https://indomodesarrollos.s3.us-east-2.amazonaws.com/MONARCA_FINAL_2.mp4",
    posterUrl:
      "https://framerusercontent.com/images/A4bWZsGkyDwV9NGzommTRXEW0.png?width=3470&height=1898",
    websiteCta: null,
  },
  identity: {
    logoUrl:
      "https://framerusercontent.com/images/q00JwDrU1MOnXbocBR1QBsKJT2I.svg?width=439&height=170",
    logoAlt: "Monarca",
    logoWidth: 382,
    logoHeight: 100,
    introText:
      "Monarca es un desarrollo vertical moderno que combina funcionalidad, estética y comodidad. Cuenta con elevadores, estacionamiento privado y para visitas, además de seguridad 24/7.",
  },
  featuresLayout: "three-plus-three",
  features: [
    {
      title: "Certeza Jurídica",
      description:
        "Tu inversión segura, con documentos en regla y respaldo legal.",
      icon: "bank",
    },
    {
      title: "Alta Plusvalía",
      description:
        "Zona en constante crecimiento, ideal para hacer crecer tu patrimonio.",
      icon: "chart",
    },
    {
      title: "Al norte de Mérida",
      description:
        "Ubicado en una de las zonas más exclusivas de Mérida, a solo minutos de Plaza La Isla y el Hospital El Faro.",
      icon: "archive",
    },
    {
      title: "Seguridad",
      description:
        "Seguridad total con vigilancia 24/7, control de accesos y resguardo de paquetería para tu tranquilidad diaria.",
      icon: "security",
    },
    {
      title: "Rooftop con alberca y camastros",
      description:
        "Rooftop con espacios diseñados para descansar, relajarte y disfrutar de momentos únicos al aire libre.",
      icon: "pool",
    },
    {
      title: "Coworking / Business center",
      description:
        "Espacios ideales para trabajar y desarrollar tus actividades profesionales con total comodidad.",
      icon: "buildings",
    },
  ],
  gallery: [
    {
      url: "https://framerusercontent.com/images/vYby1ZO2oLwVJlDMsJyftHaj0.webp?scale-down-to=2048&width=4000&height=2250",
      alt: "Monarca — vista del desarrollo 1",
    },
    {
      url: "https://framerusercontent.com/images/4PUW5mIl4QW1sDuGibtA2qal3E.webp?scale-down-to=2048&width=4000&height=2250",
      alt: "Monarca — vista del desarrollo 2",
    },
    {
      url: "https://framerusercontent.com/images/LZzWUpyhA2MspdSWhMK9X45aSsM.webp?scale-down-to=2048&width=4000&height=2250",
      alt: "Monarca — vista del desarrollo 3",
    },
    {
      url: "https://framerusercontent.com/images/7Cv6mDhIl6HNm7KWIPAHXc8ofFg.webp?scale-down-to=2048&width=4000&height=2250",
      alt: "Monarca — vista del desarrollo 4",
    },
    {
      url: "https://framerusercontent.com/images/01AGOX45QJgcXFQDdrDev2IxCQ.webp?scale-down-to=2048&width=4000&height=2250",
      alt: "Monarca — vista del desarrollo 5",
    },
    {
      url: "https://framerusercontent.com/images/eIZ36N7xyOoZ5STvU0n0hS3Egs.webp?scale-down-to=2048&width=4000&height=2250",
      alt: "Monarca — vista del desarrollo 6",
    },
    {
      url: "https://framerusercontent.com/images/1VNUr0L1dhA9diY5qRAUkBkH8.webp?scale-down-to=2048&width=4000&height=2250",
      alt: "Monarca — vista del desarrollo 7",
    },
    {
      url: "https://framerusercontent.com/images/d97MjG9j7TlHja995g9MoUJOeeY.webp?scale-down-to=2048&width=4000&height=2250",
      alt: "Monarca — vista del desarrollo 8",
    },
    {
      url: "https://framerusercontent.com/images/3qYqE599NiIiNdilg5Aay8yR14.webp?scale-down-to=2048&width=4000&height=2250",
      alt: "Monarca — vista del desarrollo 9",
    },
    {
      url: "https://framerusercontent.com/images/Q6VP9dvm1mEvOyXGJ9vptJrhAeI.webp?scale-down-to=2048&width=4000&height=2250",
      alt: "Monarca — vista del desarrollo 10",
    },
    {
      url: "https://framerusercontent.com/images/8HUF58fCp4hphnAmEyKbq52GI.webp?scale-down-to=2048&width=4000&height=2250",
      alt: "Monarca — vista del desarrollo 11",
    },
    {
      url: "https://framerusercontent.com/images/ekKmK9SgUrG9Il78hMeKqvRi5G4.webp?width=1280&height=720",
      alt: "Monarca — vista del desarrollo 12",
    },
    {
      url: "https://framerusercontent.com/images/cZzHwECEHdBoIFdBcydQ8IqAqE.webp?scale-down-to=2048&width=2553&height=945",
      alt: "Monarca — vista del desarrollo 13",
    },
    {
      url: "https://framerusercontent.com/images/xQGF1FQxeEu9zivydUqxrlla5Dw.webp?scale-down-to=2048&width=3840&height=2160",
      alt: "Monarca — vista del desarrollo 14",
    },
    {
      url: "https://framerusercontent.com/images/Y5L8iwF9MPJrcudDGSuLkBSrspU.webp?scale-down-to=2048&width=3840&height=2160",
      alt: "Monarca — vista del desarrollo 15",
    },
    {
      url: "https://framerusercontent.com/images/PijsMIdZP6ASbb2ixEX6Y1BF0.webp?scale-down-to=2048&width=3840&height=2160",
      alt: "Monarca — vista del desarrollo 16",
    },
  ],
  plusvalia: {
    heading: "Un Lugar De Alta Plusvalía",
    googleMaps: {
      title: "Google maps",
      ctaLabel: "Ver ubicación",
      href: "https://maps.app.goo.gl/avV9YA7xEEcJPYDp6",
    },
    masterPlan: {
      title: "Master Plan",
      href: null,
    },
  },
  recommended: [
    {
      id: "lakuun",
      slug: "lakuun",
      title: "Lakuun",
      badge: "Lotes disponibles",
      description: "Un espacio diseñado para disfrutar cada día",
      imageUrl: MEDIA_ASSETS.desarrollos.lakuun,
      imageAlt: "Desarrollo residencial Lakuun",
      href: "/desarrollos/lakuun",
    },
    {
      id: salinaProject.id,
      slug: salinaProject.slug,
      title: salinaProject.title,
      badge: "Nuevo",
      description: salinaProject.description,
      imageUrl: salinaProject.imageUrl,
      imageAlt: salinaProject.imageAlt,
      href: "/desarrollos/salina",
    },
  ],
};

export const DEVELOPMENTS_BY_SLUG: Record<DevelopmentSlug, DevelopmentData> = {
  solha: SOLHA_DEVELOPMENT,
  salina: SALINA_DEVELOPMENT,
  martell: MARTELL_DEVELOPMENT,
  suno: SUNO_DEVELOPMENT,
  lakuun: LAKUUN_DEVELOPMENT,
  monarca: MONARCA_DEVELOPMENT,
};
