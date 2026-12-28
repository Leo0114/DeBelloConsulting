export const WAVE_WIDTH = 1440;

const STEP = 48;

/**
 * Cresta de una ola: suma de dos senos con desfase según la semilla.
 * Es determinista, así que el HTML generado no cambia entre builds.
 */
const crestAt = (x: number, seed: number, amplitude: number) => {
  const t = (x / WAVE_WIDTH) * Math.PI * 2;
  return (
    amplitude +
    amplitude * 0.68 * Math.sin(t * 1.5 + seed * 2.1) +
    amplitude * 0.32 * Math.sin(t * 3.2 + seed * 4.7)
  );
};

/** Trazado SVG de una ola rellena hasta `height`. */
export const wavePath = (seed: number, amplitude: number, height: number) => {
  const points: [number, number][] = [];
  for (let x = 0; x <= WAVE_WIDTH; x += STEP) {
    points.push([x, Math.round(crestAt(x, seed, amplitude) * 10) / 10]);
  }

  // Curvas cuadráticas entre puntos medios: suaves con pocos nodos.
  const curve = points
    .slice(1)
    .map(([x, y], i) => {
      const [px, py] = points[i];
      return `Q${px} ${py} ${(px + x) / 2} ${Math.round(((py + y) / 2) * 10) / 10}`;
    })
    .join("");
  const [, last] = points[points.length - 1];

  return `M0 ${points[0][1]}${curve}L${WAVE_WIDTH} ${last}V${height}H0Z`;
};
