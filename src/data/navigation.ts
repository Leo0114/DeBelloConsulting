import type { IconName } from "@/components/ui/Icon";
import { sectionHref } from "@/config/site";

export interface NavLink {
  icon: IconName;
  label: string;
  href: string;
}

export const mainNav: NavLink[] = [
  { icon: "briefcase", label: "Consultoría", href: sectionHref("consulting") },
  { icon: "ai", label: "Inteligencia artificial", href: sectionHref("ai") },
  { icon: "route", label: "Método", href: sectionHref("method") },
  { icon: "question", label: "Preguntas", href: sectionHref("faq") },
];

export const loginLink: NavLink = { icon: "login", label: "Iniciar sesión", href: "/login" };

export const contactLink: NavLink = {
  icon: "form",
  label: "Solicitar diagnóstico",
  href: sectionHref("contact"),
};
