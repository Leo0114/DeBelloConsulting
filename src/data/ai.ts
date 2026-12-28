import type { IconName } from "@/components/ui/Icon";
export interface AiUseCase {
  icon: IconName;
  name: string;
  description: string;
  example: string;
}

export const aiUseCases: AiUseCase[] = [
  {
    icon: "document",
    name: "Automatizar tareas repetidas",
    description:
      "Documentos, correos y registros que hoy alguien copia de un sistema a otro.",
    example: "Leer facturas de proveedores, clasificarlas y registrarlas.",
  },
  {
    icon: "chat",
    name: "Asistentes para su equipo",
    description:
      "Respuestas basadas en los documentos de su empresa, con la fuente a la vista.",
    example: "Consultar políticas, contratos o fichas técnicas en segundos.",
  },
  {
    icon: "forecast",
    name: "Análisis y pronóstico",
    description:
      "Señales en sus propios datos que ayudan a anticipar la demanda y el riesgo.",
    example: "Estimar ventas por producto antes de comprar inventario.",
  },
];

export interface TradingBotTrait {
  icon: IconName;
  name: string;
  description: string;
}

export const tradingBotTraits: TradingBotTrait[] = [
  {
    icon: "rules",
    name: "Reglas escritas",
    description: "La estrategia se define antes de operar, no durante.",
  },
  {
    icon: "shield",
    name: "Riesgo acotado",
    description: "El límite de exposición se fija antes de la primera operación.",
  },
  {
    icon: "record",
    name: "Registro completo",
    description: "Cada operación queda anotada para poder revisarla después.",
  },
];
