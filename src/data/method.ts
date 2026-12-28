import type { IconName } from "@/components/ui/Icon";
export interface MethodStep {
  icon: IconName;
  name: string;
  description: string;
  outcome: string;
}

export const methodSteps: MethodStep[] = [
  {
    icon: "diagnosis",
    name: "Diagnóstico",
    description:
      "Hablamos con quienes dirigen y con quienes operan, y revisamos la información de la empresa.",
    outcome: "Una lista corta de problemas, con su causa y su costo.",
  },
  {
    icon: "map",
    name: "Plan",
    description:
      "Ordenamos las acciones por impacto y esfuerzo, y acordamos cuáles se hacen primero.",
    outcome: "Un plan con fechas, responsables y presupuesto.",
  },
  {
    icon: "build",
    name: "Ejecución",
    description:
      "Trabajamos junto a su equipo para que los cambios se queden cuando nosotros no estemos.",
    outcome: "Procesos y herramientas funcionando, no solo recomendados.",
  },
  {
    icon: "gauge",
    name: "Seguimiento",
    description:
      "Medimos contra el punto de partida y corregimos lo que no dio el resultado esperado.",
    outcome: "Una comparación honesta entre el antes y el después.",
  },
];
