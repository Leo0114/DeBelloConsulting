import {
  ArrowDown, Building2, ChartPie, ChartSpline, Check, ClipboardCheck, Compass, Eye, FileCheck,
  FileInput, Flag, Gauge, Hammer, History, Landmark, ListChecks, Lock, LogIn, Mail, Map, Menu,
  MessageCircleQuestionMark, MessageSquareText, MessagesSquare, Percent, Plus, Repeat, Route,
  ScrollText, SearchCheck, Send, ShieldCheck, Signpost, Sparkles, Stethoscope, Tag, Target,
  TriangleAlert, User, Workflow, X, ChartColumn,
} from "lucide-react";

/** Único punto de contacto con la librería de iconos. El resto usa nombres. */
const icons = {
  ai: Sparkles,
  alert: TriangleAlert,
  audit: SearchCheck,
  briefcase: Landmark,
  build: Hammer,
  chart: ChartColumn,
  chat: MessagesSquare,
  check: Check,
  close: X,
  company: Building2,
  compass: Compass,
  deliver: FileCheck,
  diagnosis: Stethoscope,
  document: FileInput,
  down: ArrowDown,
  finance: ChartPie,
  forecast: ChartSpline,
  form: ClipboardCheck,
  gauge: Gauge,
  goal: Target,
  history: History,
  lock: Lock,
  login: LogIn,
  mail: Mail,
  map: Map,
  menu: Menu,
  message: MessageSquareText,
  outcome: Flag,
  percent: Percent,
  person: User,
  plus: Plus,
  process: Workflow,
  question: MessageCircleQuestionMark,
  record: ListChecks,
  repeat: Repeat,
  review: Eye,
  route: Route,
  rules: ScrollText,
  send: Send,
  shield: ShieldCheck,
  signpost: Signpost,
  tag: Tag,
} as const;

export type IconName = keyof typeof icons;

interface IconProps {
  name: IconName;
  className?: string;
}

/** Siempre decorativo: el texto que lo acompaña es el que se anuncia. */
export default function Icon({ name, className = "size-5" }: IconProps) {
  const Glyph = icons[name];
  return (
    <Glyph aria-hidden="true" focusable="false" strokeWidth={1.75} className={`shrink-0 ${className}`} />
  );
}
