export interface MethodStep {
  name: string;
  description: string;
  outcome: string;
}

export const methodSteps: MethodStep[] = [
  {
    name: "Diagnóstico",
    description:
      "Hablamos con quienes dirigen y con quienes operan, y revisamos la información de la empresa.",
    outcome: "Una lista corta de problemas, con su causa y su costo.",
  },
  {
    name: "Plan",
    description:
      "Ordenamos las acciones por impacto y esfuerzo, y acordamos cuáles se hacen primero.",
    outcome: "Un plan con fechas, responsables y presupuesto.",
  },
  {
    name: "Ejecución",
    description:
      "Trabajamos junto a su equipo para que los cambios se queden cuando nosotros no estemos.",
    outcome: "Procesos y herramientas funcionando, no solo recomendados.",
  },
  {
    name: "Seguimiento",
    description:
      "Medimos contra el punto de partida y corregimos lo que no dio el resultado esperado.",
    outcome: "Una comparación honesta entre el antes y el después.",
  },
];
