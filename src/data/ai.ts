export interface AiUseCase {
  name: string;
  description: string;
  example: string;
}

export const aiUseCases: AiUseCase[] = [
  {
    name: "Automatizar tareas repetidas",
    description:
      "Documentos, correos y registros que hoy alguien copia de un sistema a otro.",
    example: "Leer facturas de proveedores, clasificarlas y registrarlas.",
  },
  {
    name: "Asistentes para su equipo",
    description:
      "Respuestas basadas en los documentos de su empresa, con la fuente a la vista.",
    example: "Consultar políticas, contratos o fichas técnicas en segundos.",
  },
  {
    name: "Análisis y pronóstico",
    description:
      "Señales en sus propios datos que ayudan a anticipar la demanda y el riesgo.",
    example: "Estimar ventas por producto antes de comprar inventario.",
  },
];

export const tradingBotTraits = [
  {
    name: "Reglas escritas",
    description: "La estrategia se define antes de operar, no durante.",
  },
  {
    name: "Riesgo acotado",
    description: "El límite de exposición se fija antes de la primera operación.",
  },
  {
    name: "Registro completo",
    description: "Cada operación queda anotada para poder revisarla después.",
  },
];
