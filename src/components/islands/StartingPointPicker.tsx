import { useState } from "react";
import type { StartingPoint } from "@/data/starting-points";
import TopicLink from "./TopicLink";

interface StartingPointPickerProps {
  points: StartingPoint[];
}

export default function StartingPointPicker({ points }: StartingPointPickerProps) {
  const [selectedId, setSelectedId] = useState(points[0].id);
  const selected = points.find((point) => point.id === selectedId) ?? points[0];

  return (
    <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
      <fieldset>
        <legend className="sr-only">Situación de su empresa</legend>
        <div className="grid gap-2">
          {points.map(({ id, situation }) => (
            <label
              key={id}
              className="flex min-h-14 cursor-pointer items-center rounded-lg px-5 py-3 text-lead font-medium transition-colors duration-200 hover:bg-celadon/60 has-checked:bg-celadon has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink"
            >
              <input
                type="radio"
                name="situacion"
                value={id}
                checked={id === selectedId}
                onChange={() => setSelectedId(id)}
                className="mr-4 size-5 shrink-0 accent-ink outline-none"
              />
              {situation}
            </label>
          ))}
        </div>
      </fieldset>

      <div
        aria-live="polite"
        className="flex flex-col rounded-xl bg-ink p-7 text-foam md:p-10 lg:min-h-128 lg:p-14"
      >
        <h3 className="font-wide text-subtitle">{selected.answer}</h3>
        <p className="mt-5 max-w-[60ch] leading-relaxed text-celadon">{selected.reason}</p>
        <p className="mt-8 font-semibold">Lo primero que miraríamos</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-ember">
          {selected.firstChecks.map((check) => (
            <li key={check}>{check}</li>
          ))}
        </ul>
        <div className="mt-10 lg:mt-auto lg:pt-10">
          <TopicLink topic={selected.topic}>Hablar de este caso</TopicLink>
        </div>
      </div>
    </div>
  );
}
