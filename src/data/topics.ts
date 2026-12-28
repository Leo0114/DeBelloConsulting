/** Temas del formulario de contacto. Los demás módulos los referencian por id. */
export const topics = [
  { id: "auditoria", label: "Auditoría empresarial" },
  { id: "estrategia", label: "Estrategia y dirección" },
  { id: "procesos", label: "Procesos y operación" },
  { id: "finanzas", label: "Finanzas y control de gestión" },
  { id: "ia", label: "Inteligencia artificial" },
  { id: "bot", label: "Bot de trading" },
  { id: "otro", label: "Todavía no lo sé" },
] as const;

export type TopicId = (typeof topics)[number]["id"];

export const topicIds = topics.map((topic) => topic.id) as [
  TopicId,
  ...TopicId[],
];
