"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { escucharSouffle } from "@/lib/souffle";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Fleur } from "./Fleur";

/** la flor chiquita del menú: se abre y se cierra con la misma respiración que el inicio */
export function FleurQuiRespire({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const quieto = useReducedMotion();

  useGSAP(
    () => {
      const flor = ref.current;
      if (quieto || !flor) return;
      // the whole drawing turns and swells, not the petals inside it: a transform on the <svg> is the compositor's
      // work, while one inside it made the page paint again on every frame, on every page (the menu's flower is
      // always on screen). The drawing is only its petals, so the pixels are the same
      const escala = gsap.quickSetter(flor, "scale");
      const giro = gsap.quickSetter(flor, "rotation", "deg");
      return escucharSouffle((v) => {
        escala(0.86 + v * 0.16);
        giro(v * 14);
      }, flor);
    },
    { dependencies: [quieto], revertOnUpdate: true },
  );

  return <Fleur ref={ref} className={`will-change-transform ${className ?? ""}`} trazo={9} />;
}
