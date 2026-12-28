import type { IconName } from "@/components/ui/Icon";
import type { TopicId } from "./topics";

export interface StartingPoint {
  icon: IconName;
  id: string;
  situation: string;
  answer: string;
  reason: string;
  firstChecks: string[];
  topic: TopicId;
}

export const startingPoints: StartingPoint[] = [
  {
    id: "margen",
    icon: "percent",
    situation: "Vendemos más, pero ganamos lo mismo",
    answer: "Empezaríamos por una auditoría de rentabilidad",
    reason:
      "Cuando las ventas suben y la utilidad no, el problema suele estar en qué se vende, a quién y a qué costo. Antes de vender más, conviene saber qué parte del negocio sostiene al resto.",
    firstChecks: [
      "Margen por producto, cliente y canal",
      "Costos fijos que crecieron con las ventas",
      "Descuentos y condiciones de pago",
    ],
    topic: "auditoria",
  },
  {
    id: "dependencia",
    icon: "person",
    situation: "Todo pasa por una sola persona",
    answer: "Empezaríamos por repartir las decisiones",
    reason:
      "Una empresa que se detiene cuando falta su director tiene un límite de crecimiento. El trabajo es definir quién decide qué, con qué información y hasta qué monto.",
    firstChecks: [
      "Decisiones que hoy esperan una firma",
      "Funciones sin responsable claro",
      "Conocimiento que no está escrito",
    ],
    topic: "estrategia",
  },
  {
    id: "manual",
    icon: "repeat",
    situation: "El equipo repite las mismas tareas a mano",
    answer: "Empezaríamos por un proceso que valga la pena automatizar",
    reason:
      "Automatizar un proceso desordenado solo acelera el desorden. Primero se simplifica la tarea y después se decide si necesita inteligencia artificial, una integración o una hoja menos.",
    firstChecks: [
      "Horas semanales por tarea repetida",
      "Errores y retrabajo que genera",
      "Sistemas que no se comunican entre sí",
    ],
    topic: "ia",
  },
  {
    id: "datos",
    icon: "chart",
    situation: "Tenemos datos, pero decidimos por intuición",
    answer: "Empezaríamos por un tablero de pocas cifras",
    reason:
      "Casi nunca faltan reportes: faltan los cinco números que obligan a actuar. Los elegimos con usted y dejamos claro de dónde sale cada uno.",
    firstChecks: [
      "Reportes que nadie usa",
      "Cifras que cambian según quién las calcule",
      "Tiempo que tarda el cierre de mes",
    ],
    topic: "finanzas",
  },
  {
    id: "crecer",
    icon: "signpost",
    situation: "Queremos crecer y no sabemos hacia dónde",
    answer: "Empezaríamos por comparar las opciones con números",
    reason:
      "Abrir otra sede, otro país u otra línea de negocio compite por el mismo dinero y el mismo equipo. Ponemos las alternativas una junto a otra para que elija con criterio.",
    firstChecks: [
      "Capacidad real de la operación actual",
      "Capital y tiempo que pide cada opción",
      "Qué tendría que salir mal para perder dinero",
    ],
    topic: "estrategia",
  },
];
