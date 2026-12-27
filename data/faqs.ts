/**
 * Exact 5 FAQ items extracted from `Home.tsx` in the Framer export.
 */

export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

export const HOME_FAQS: readonly FaqItem[] = [
  {
    id: "faq-01",
    number: "01",
    question: "¿Cómo inicio mi inversión?",
    answer:
      "Nuestro equipo de asesores te guía paso a paso. Evaluamos tu perfil financiero y te presentamos opciones de inversión adaptadas a tus necesidades.",
  },
  {
    id: "faq-02",
    number: "02",
    question: "¿Qué zonas desarrollamos?",
    answer:
      "Nos especializamos en proyectos en Mérida y su zona metropolitana. Cada desarrollo está cuidadosamente seleccionado para ofrecer valor y potencial de crecimiento.",
  },
  {
    id: "faq-03",
    number: "03",
    question: "¿Cuánto tiempo tardan?",
    answer:
      "Cada proyecto tiene un tiempo estimado de 18 a 24 meses. Trabajamos con precisión y transparencia para cumplir nuestros compromisos.",
  },
  {
    id: "faq-04",
    number: "04",
    question: "¿Ofrecen financiamiento?",
    answer:
      "Contamos con alianzas estratégicas con instituciones financieras. Te ayudamos a encontrar las mejores opciones de crédito para tu inversión.",
  },
  {
    id: "faq-05",
    number: "05",
    question: "¿Puedo visitar obras?",
    answer:
      "Organizamos recorridos periódicos para que conozcas nuestros desarrollos. Agenda una visita con nuestro equipo de asesores.",
  },
];
