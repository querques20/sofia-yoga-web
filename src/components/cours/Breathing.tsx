"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { escucharSouffle } from "@/lib/souffle";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * What it holds breathes with the site: it swells a little from its foot on the in-breath and settles on the
 * out-breath (the breath is the site's, `lib/souffle.ts`, so every figure on the page breathes together). `sway`:
 * it also leans a touch to one side and back, a figure finding its balance. It rests while off screen. With
 * reduced motion it stands still
 */
export function Breathing({ children, className = "", sway = false }: { children: ReactNode; className?: string; sway?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();

  useGSAP(
    () => {
      const box = root.current;
      if (!box || still) return;
      gsap.set(box, { transformOrigin: "50% 100%" });
      const scale = gsap.quickSetter(box, "scale");
      const turn = gsap.quickSetter(box, "rotation", "deg");
      return escucharSouffle((v) => {
        scale(1 + v * 0.04);
        if (sway) turn((v - 0.5) * 3);
      }, box);
    },
    { scope: root, dependencies: [still, sway], revertOnUpdate: true },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
