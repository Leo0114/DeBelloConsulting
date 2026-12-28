export const site = {
  name: "De Bello Consulting",
  lang: "es-419",
  ogLocale: "es_LA",
  title: "Consultoría empresarial e inteligencia artificial | De Bello Consulting",
  description:
    "Consultoría y auditoría para empresas de Latinoamérica. Ordenamos finanzas, procesos y estrategia, y aplicamos inteligencia artificial donde da resultado.",
  areaServed: "Latinoamérica",
} as const;

/** Ids de las secciones de la landing. Única fuente para anclas y enlaces. */
export const sectionIds = {
  start: "por-donde-empezar",
  consulting: "consultoria-empresarial",
  ai: "inteligencia-artificial",
  tradingBot: "bot-de-trading",
  method: "metodo",
  faq: "preguntas",
  contact: "contacto",
} as const;

export const sectionHref = (id: keyof typeof sectionIds) =>
  `/#${sectionIds[id]}`;
