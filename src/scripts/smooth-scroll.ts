import Lenis from "lenis";
import "lenis/dist/lenis.css";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let lenis: Lenis | null = null;

/** Lenis solo existe si la persona no ha pedido reducir el movimiento. */
const syncWithPreference = () => {
  if (reducedMotion.matches) {
    lenis?.destroy();
    lenis = null;
    return;
  }
  lenis ??= new Lenis({ autoRaf: true, anchors: true, lerp: 0.12 });
};

syncWithPreference();
reducedMotion.addEventListener("change", syncWithPreference);
