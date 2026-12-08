"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * The mats it holds (`[data-mat]`, each with its roll `[data-roll]` beside it) unroll once, from their top edge
 * down, when the reader gets to them, one a little after the other: the mat shows from under a roll that travels
 * down its edge and is gone once the mat lies flat. The way a mat is laid out before a class. With reduced
 * motion they already lie flat
 */
export function Unroll({ children, className = "" }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();

  useGSAP(
    () => {
      const box = root.current;
      if (!box || still) return;
      const mats = gsap.utils.toArray<HTMLElement>("[data-mat]", box);
      const rolls = gsap.utils.toArray<HTMLElement>("[data-roll]", box);
      if (!mats.length) return;
      gsap.set(mats, { clipPath: "inset(0 0 100% 0 round 1.5rem)" });
      gsap.set(rolls, { top: "0%", opacity: 1 });
      const unroll = gsap.timeline({ paused: true, defaults: { ease: "power2.inOut" } });
      mats.forEach((mat, i) => {
        const at = i * 0.22;
        unroll.to(mat, { clipPath: "inset(0 0 0% 0 round 1.5rem)", duration: 1.1 }, at);
        const roll = rolls[i];
        if (roll) unroll.to(roll, { top: "100%", duration: 1.1 }, at).to(roll, { opacity: 0, duration: 0.3 }, at + 0.9);
      });
      const trigger = ScrollTrigger.create({ trigger: box, start: "top 72%", once: true, onEnter: () => unroll.play() });
      return () => {
        trigger.kill();
        unroll.kill();
      };
    },
    { scope: root, dependencies: [still], revertOnUpdate: true },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
