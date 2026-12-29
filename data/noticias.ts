export interface NoticiaSection {
  heading?: string;
  headingLevel?: "h3" | "h4" | "h5";
  paragraphs: readonly string[];
}

export interface NoticiaArticle {
  slug: "crecimiento-en-merida" | "inversion-inteligente" | "asegura-tu-futuro";
  title: string;
  excerpt: string;
  cardImageUrl: string;
  heroImageUrl: string;
  imageAlt: string;
  sections: readonly NoticiaSection[];
  gallery: readonly string[];
}

export const NOTICIAS_ARTICLES: readonly NoticiaArticle[] = [
  {
    slug: "crecimiento-en-merida",
    title: "Crecimiento inmobiliario en Mérida",
    excerpt:
      "La ciudad de Mérida y su entorno se encuentran en un momento de fuerte...",
    cardImageUrl:
      "https://framerusercontent.com/images/q9YzXn3fJ5PNkdPG9U8jYovQNg.jpg?scale-down-to=1024&width=3024&height=4032",
    heroImageUrl:
      "https://framerusercontent.com/images/q9YzXn3fJ5PNkdPG9U8jYovQNg.jpg?scale-down-to=2048&width=3024&height=4032",
    imageAlt: "Arquitectura tradicional e inmobiliaria en Mérida, Yucatán",
    sections: [
      {
        heading: "Panorama general",
        headingLevel: "h4",
        paragraphs: [
          "La ciudad de Mérida y su entorno se encuentran en un momento de fuerte expansión inmobiliaria y económica: un escenario que llama la atención de inversionistas nacionales y extranjeros. Varios factores convergen para situarla como una de las oportunidades más sólidas de México para invertir en bienes raíces.",
        ],
      },
      {
        heading: "Factores que impulsan la inversión",
        headingLevel: "h4",
        paragraphs: [],
      },
      {
        heading: "a) Crecimiento económico y demográfico",
        headingLevel: "h5",
        paragraphs: [
          "El estado de Yucatán ha mostrado tasas de crecimiento por encima de la media nacional durante los últimos años, lo cual genera un entorno favorable para el mercado inmobiliario. Asimismo, la llegada constante de nuevos residentes y personas que buscan calidad de vida ha incrementado la demanda de vivienda.",
        ],
      },
      {
        heading: "b) Seguridad y calidad de vida",
        headingLevel: "h5",
        paragraphs: [
          "Mérida es reconocida como una de las ciudades con mayor sensación de seguridad en México, lo que añade un valor importante para inversionistas que buscan estabilidad en el largo plazo. Además, su combinación de patrimonio histórico, buen clima, infraestructura y servicios contribuye a una alta calidad de vida, lo que atrae tanto a compradores como a arrendatarios.",
        ],
      },
      {
        heading: "c) Plusvalía inmobiliaria y demanda sostenida",
        headingLevel: "h5",
        paragraphs: [
          "En zonas clave de Mérida la plusvalía ha mostrado crecimientos sostenidos. Por ejemplo, se estiman tasas anuales de entre 12 % y 18 % en zonas residenciales consolidadas. Asimismo, la demanda de vivienda permanece activa, lo que favorece tanto la adquisición como la renta.",
        ],
      },
      {
        heading: "d) Oferta todavía accesible comparada con otros destinos",
        headingLevel: "h5",
        paragraphs: [
          "Comparado con ciudades turísticas o de inversión más maduras del país, Mérida aún presenta precios más accesibles, lo cual abre una puerta de entrada para inversionistas. Esta “brecha” de precio más baja puede traducirse en un mayor potencial de ganancia a medida que avance el desarrollo urbano.",
        ],
      },
      {
        heading: "e) Infraestructura, localización estratégica y conectividad",
        headingLevel: "h5",
        paragraphs: [
          "Mérida está mejorando continuamente su infraestructura urbana —vialidades, servicios, desarrollos residenciales— lo cual refuerza su atractivo. La ciudad también está bien situada para el turismo, la vida residencial y como hub regional, lo que le da dinamismo al mercado inmobiliario.",
        ],
      },
    ],
    gallery: [
      "https://framerusercontent.com/images/NDq20gwEjjqEMkGe9QTrwRWugk.jpg?scale-down-to=1024&width=3661&height=2810",
      "https://framerusercontent.com/images/tXs6kfBh4Zqe3j52SJbJLSvLkOg.jpg?scale-down-to=1024&width=3006&height=4000",
      "https://framerusercontent.com/images/wonRbOUCVrqhjDvpSvUtKVuQmg.jpg?scale-down-to=2048&width=4027&height=6040",
    ],
  },
  {
    slug: "inversion-inteligente",
    title: "Inversión inteligente en bienes raíces",
    excerpt:
      "En los últimos años, invertir en bienes raíces se ha consolidado como una de las estrategias...",
    cardImageUrl:
      "https://framerusercontent.com/images/NrBdfVad9h928lMhKlDrIO4pT8.jpg?scale-down-to=512&width=4990&height=3327",
    heroImageUrl:
      "https://framerusercontent.com/images/NrBdfVad9h928lMhKlDrIO4pT8.jpg?scale-down-to=2048&width=4990&height=3327",
    imageAlt: "Crecimiento financiero e inversión inteligente en bienes raíces",
    sections: [
      {
        paragraphs: [
          "En los últimos años, invertir en bienes raíces se ha consolidado como una de las estrategias más seguras y rentables para quienes buscan hacer crecer su patrimonio. Dentro de este sector, los lotes de inversión destacan como una opción accesible, estable y con gran potencial de valorización a mediano y largo plazo. Pero, ¿qué hace que invertir en terrenos sea tan atractivo?",
        ],
      },
      {
        heading: "Es una inversión tangible y segura",
        headingLevel: "h3",
        paragraphs: [
          "A diferencia de otros instrumentos financieros, un lote no se devalúa con el tiempo ni depende directamente de la volatilidad de los mercados. Es un bien físico que puedes ver, tocar y mantener, lo que brinda mayor tranquilidad y seguridad al inversionista.",
        ],
      },
      {
        heading: "La plusvalía trabaja a tu favor",
        headingLevel: "h3",
        paragraphs: [
          "Con el crecimiento urbano y la expansión de las ciudades, los terrenos bien ubicados tienden a incrementar su valor año con año. Esto significa que, con el paso del tiempo, el mismo lote que adquiriste hoy puede valer mucho más, generando una ganancia de capital significativa sin necesidad de grandes esfuerzos.",
        ],
      },
      {
        heading: "Accesibilidad y flexibilidad",
        headingLevel: "h3",
        paragraphs: [
          "Invertir en un lote es mucho más accesible que comprar una propiedad construida. Además, te permite decidir el ritmo de desarrollo de tu inversión: puedes mantenerlo para futura venta, construir una vivienda o un negocio, o incluso heredarlo a tus hijos como parte de tu patrimonio familiar.",
        ],
      },
      {
        heading: "Bajos costos de mantenimiento",
        headingLevel: "h3",
        paragraphs: [
          "A diferencia de otros bienes raíces, los lotes no requieren mantenimiento constante, servicios o remodelaciones, lo que se traduce en menores gastos y una administración más sencilla. Es una inversión que no demanda tiempo ni dinero adicional para conservar su valor.",
        ],
      },
      {
        heading: "Una oportunidad para generar ingresos",
        headingLevel: "h3",
        paragraphs: [
          "Además de la plusvalía, un terreno puede convertirse en una fuente de ingresos: renta temporal, uso agrícola, desarrollo turístico o incluso como espacio para proyectos sostenibles. Las posibilidades dependen de la ubicación y del tipo de desarrollo que se esté impulsando en la zona.",
        ],
      },
      {
        heading: "En resumen",
        headingLevel: "h3",
        paragraphs: [
          "Invertir en lotes es una forma inteligente de hacer crecer tu patrimonio con estabilidad y visión a futuro. Es una decisión que combina seguridad, accesibilidad y rentabilidad, ideal tanto para inversionistas primerizos como para quienes buscan diversificar su portafolio con activos de valor real.",
        ],
      },
    ],
    gallery: [
      "https://framerusercontent.com/images/nucnWWXck6lB8aVjdr4mLC785q8.jpg?scale-down-to=1024&width=4536&height=3027",
      "https://framerusercontent.com/images/R5HFifyZLALcj59aNG0yACptUSw.jpg?scale-down-to=1024&width=6000&height=4000",
      "https://framerusercontent.com/images/IIJGirLT3Ota2go6egJ0vMmxtDA.jpg?scale-down-to=2048&width=3123&height=5192",
    ],
  },
  {
    slug: "asegura-tu-futuro",
    title: "Terrenos: la inversión inteligente para asegurar tu futuro financiero",
    excerpt:
      "Invertir en terrenos se ha convertido en una de las estrategias más sólidas para quienes buscan...",
    cardImageUrl:
      "https://framerusercontent.com/images/5wm0ufyVSRdVrgO2VU0fE78biYo.jpg?scale-down-to=512&width=4592&height=3448",
    heroImageUrl:
      "https://framerusercontent.com/images/5wm0ufyVSRdVrgO2VU0fE78biYo.jpg?scale-down-to=2048&width=4592&height=3448",
    imageAlt: "Inversión en terrenos para asegurar tu futuro financiero",
    sections: [
      {
        paragraphs: [
          "Invertir en terrenos se ha convertido en una de las estrategias más sólidas para quienes buscan construir un patrimonio duradero. Más allá de ser una simple compra, se trata de una decisión financiera estratégica que ofrece estabilidad, crecimiento y seguridad frente a los cambios económicos.",
          "A continuación, te compartimos por qué los terrenos son una opción que vale la pena considerar:",
        ],
      },
      {
        heading: "Un bien que siempre conserva su valor",
        headingLevel: "h3",
        paragraphs: [
          "El terreno es un recurso limitado: no se puede fabricar más tierra. Esto lo convierte en un activo que mantiene su valor con el tiempo, incluso ante crisis económicas o inflaciones. A diferencia de otros bienes, el suelo no se desgasta ni pierde utilidad.",
        ],
      },
      {
        heading: "Crecimiento constante de plusvalía",
        headingLevel: "h3",
        paragraphs: [
          "Las zonas con desarrollo urbano, infraestructura o interés turístico suelen incrementar su valor año tras año. Invertir hoy en un terreno en expansión puede representar una ganancia considerable en el futuro, especialmente si se encuentra en un destino con proyección de crecimiento.",
        ],
      },
      {
        heading: "Baja inversión inicial y alta rentabilidad",
        headingLevel: "h3",
        paragraphs: [
          "En comparación con la compra de propiedades edificadas, los terrenos suelen requerir una inversión inicial más accesible, permitiendo a más personas entrar al mundo inmobiliario. Con el tiempo, esa inversión puede duplicar o incluso triplicar su valor.",
        ],
      },
      {
        heading: "Flexibilidad total de uso",
        headingLevel: "h3",
        paragraphs: [
          "Un lote te da libertad. Puedes esperar a que se valorice, venderlo, construir tu hogar, desarrollar un negocio o usarlo como parte de un proyecto familiar. Esta flexibilidad lo convierte en una inversión adaptable a tus metas y etapa de vida.",
        ],
      },
      {
        heading: "Protección frente a la inflación",
        headingLevel: "h3",
        paragraphs: [
          "Mientras los precios suben y el dinero pierde poder adquisitivo, los terrenos aumentan su valor. Es una forma inteligente de proteger tu capital y mantener tu patrimonio a salvo de los efectos inflacionarios.",
        ],
      },
    ],
    gallery: [
      "https://framerusercontent.com/images/7JIUPFPwfosV4WJ7pPCUroa2F4.jpg?scale-down-to=1024&width=4000&height=2667",
      "https://framerusercontent.com/images/IIJGirLT3Ota2go6egJ0vMmxtDA.jpg?scale-down-to=1024&width=3123&height=5192",
      "https://framerusercontent.com/images/wonRbOUCVrqhjDvpSvUtKVuQmg.jpg?scale-down-to=2048&width=4027&height=6040",
    ],
  },
];
