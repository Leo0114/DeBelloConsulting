import type { ReactNode } from "react";
import Icon, { type IconName } from "@/components/ui/Icon";

interface ControlProps {
  id: string;
  className: string;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
}

interface FieldProps {
  id: string;
  label: string;
  icon: IconName;
  error?: string;
  children: (control: ControlProps) => ReactNode;
}

const controlStyles =
  "mt-2 block w-full min-h-12 rounded-lg border border-ink-soft bg-white px-4 py-3 text-base text-ink caret-ember focus-visible:outline-3 focus-visible:outline-offset-0 focus-visible:outline-ink aria-invalid:border-danger";

/** Etiqueta, control y error. El control se recibe como función para no atarse a un tipo. */
export function Field({ id, label, icon, error, children }: FieldProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="flex items-center gap-2 font-semibold">
        <Icon name={icon} className="size-4.5" />
        {label}
      </label>
      {children({
        id,
        className: controlStyles,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
      })}
      {error && (
        <p id={errorId} className="mt-2 text-sm font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
