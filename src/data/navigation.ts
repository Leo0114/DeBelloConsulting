import { sectionHref } from "@/config/site";

export interface NavLink {
  label: string;
  href: string;
}

export const mainNav: NavLink[] = [
  { label: "Consultoría", href: sectionHref("consulting") },
  { label: "Inteligencia artificial", href: sectionHref("ai") },
  { label: "Método", href: sectionHref("method") },
  { label: "Preguntas", href: sectionHref("faq") },
];

export const loginLink: NavLink = { label: "Iniciar sesión", href: "/login" };

export const contactLink: NavLink = {
  label: "Solicitar diagnóstico",
  href: sectionHref("contact"),
};
