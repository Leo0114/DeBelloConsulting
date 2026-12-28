export type ButtonVariant = "primary" | "dark" | "outline";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg px-6 py-3 text-center text-base font-semibold transition-[background-color,color,transform] duration-200 active:scale-[0.98] active:duration-75 motion-reduce:active:scale-100";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-ember text-ink hover:bg-ember-bright",
  dark: "bg-ink text-foam hover:bg-ink-raised",
  outline: "border border-current hover:bg-foam hover:text-ink",
};

/** Estilo único de botón, compartido por los componentes de Astro y de React. */
export const buttonStyles = (variant: ButtonVariant = "primary") =>
  `${base} ${variants[variant]}`;
