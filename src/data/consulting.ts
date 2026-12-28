import type { IconName } from "@/components/ui/Icon";
export interface ConsultingService {
  icon: IconName;
  name: string;
  summary: string;
  reviews: string;
  delivers: string;
}

export const consultingServices: ConsultingService[] = [
  {
    icon: "audit",
    name: "Auditoría empresarial",
    summary: "Una revisión independiente de cómo funciona su empresa hoy.",
    reviews: "Finanzas, procesos, estructura y riesgos de la operación.",
    delivers: "Un informe con hallazgos ordenados por impacto y urgencia.",
  },
  {
    icon: "compass",
    name: "Estrategia y dirección",
    summary: "Prioridades claras para el próximo año, no para el próximo lustro.",
    reviews: "Mercado, propuesta de valor, opciones de crecimiento y equipo directivo.",
    delivers: "Un plan con metas, responsables y lo que se deja de hacer.",
  },
  {
    icon: "process",
    name: "Procesos y operación",
    summary: "Menos pasos entre el pedido del cliente y el dinero en la cuenta.",
    reviews: "Flujos de trabajo, tiempos de espera, retrabajo y sistemas en uso.",
    delivers: "Procesos rediseñados, documentados y probados con su equipo.",
  },
  {
    icon: "finance",
    name: "Finanzas y control de gestión",
    summary: "Cifras que llegan a tiempo para decidir.",
    reviews: "Rentabilidad, flujo de efectivo, presupuesto y cierre mensual.",
    delivers: "Un tablero de control y una rutina para revisarlo cada mes.",
  },
];
