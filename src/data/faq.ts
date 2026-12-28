export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "¿Qué hace una consultoría empresarial?",
    answer:
      "Analiza cómo funciona una empresa, identifica qué limita sus resultados y ayuda a corregirlo. En De Bello Consulting ese trabajo abarca auditoría, estrategia, procesos, finanzas e inteligencia artificial.",
  },
  {
    question: "¿La auditoría empresarial sustituye a la auditoría contable obligatoria?",
    answer:
      "No. Es una auditoría de gestión: revisa cómo opera la empresa y dónde pierde dinero o tiempo. La auditoría legal de estados financieros la firma un contador o auditor autorizado en su país.",
  },
  {
    question: "¿Trabajan con empresas de toda Latinoamérica?",
    answer:
      "Sí. Trabajamos en español con empresas de la región. Los temas legales y fiscales propios de cada país se coordinan con sus asesores locales.",
  },
  {
    question: "¿Cuánto cuesta un proyecto de consultoría?",
    answer:
      "Depende del tamaño de la empresa y del alcance. Con la información de la primera conversación preparamos una propuesta por escrito, con entregables y precio.",
  },
  {
    question: "¿Necesito tener mis datos ordenados para usar inteligencia artificial?",
    answer:
      "No para empezar. Parte del diagnóstico es ver qué datos existen, en qué estado están y qué proyecto es viable con ellos. A veces el primer paso es ordenar, no automatizar.",
  },
  {
    question: "¿El bot de trading garantiza ganancias?",
    answer:
      "No. Ningún sistema puede garantizarlas. El bot aplica reglas definidas de antemano, pero operar en los mercados implica riesgo de perder parte o todo el capital.",
  },
];
