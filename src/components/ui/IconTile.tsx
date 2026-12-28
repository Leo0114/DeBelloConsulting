import Icon, { type IconName } from "./Icon";

interface IconTileProps {
  name: IconName;
  tone?: "light" | "dark" | "ember";
  className?: string;
}

/** Icono sobre una pieza en relieve. */
export default function IconTile({ name, tone = "light", className = "" }: IconTileProps) {
  return (
    <span
      data-tone={tone}
      className={`tile inline-grid size-13 shrink-0 place-items-center rounded-xl ${className}`}
    >
      <Icon name={name} className="size-6" />
    </span>
  );
}
