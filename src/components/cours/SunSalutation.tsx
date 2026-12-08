"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { respiracionPropia } from "@/lib/souffle";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Flow } from "./Flow";
import type { PoseId } from "./poses";

// the round as it is breathed, one pose per half-breath: in, the arms rise; out, she folds; in, half lift; out,
// plank; in, cobra; out, downward dog; in, half lift; out, fold; in, the arms rise; out, back to standing
const ROUND: PoseId[] = ["mountain", "armsUp", "fold", "halfLift", "plank", "cobra", "downDog", "halfLift", "fold", "armsUp"];
// she breathes half as quick again as the site (Facundo, 2026-12-08: «un poco más rápido»): in for about 2.7
// seconds, out for 4, the round in about 33 instead of 50. The site's breath keeps its pace for everything else; the
// figure, her sun and the two words share this one, so they stay together
const BREATH = respiracionPropia(1.5);

/**
 * A figure going round a sun salutation (Flow) at a breath of her own, a little quicker than the site's, with the
 * sun she salutes behind her,
 * rising on the in-breath and going down on the out-breath, and «inspire» and «expire» in handwriting at her
 * sides, the one of the moment full and the other faint. It is the moving part of «Ce que j'enseigne» on the
 * classes page. Rests while off screen; with reduced motion she stands in mountain pose
 */
export function SunSalutation({ inhale, exhale, label, className = "" }: { inhale: string; exhale: string; label: string; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();

  useGSAP(
    () => {
      const box = root.current;
      if (!box || still) return;
      const inWord = box.querySelector<HTMLElement>("[data-inhale]");
      const outWord = box.querySelector<HTMLElement>("[data-exhale]");
      const sun = box.querySelector<HTMLElement>("[data-sun]");
      const rise = sun ? gsap.quickSetter(sun, "y", "px") : null;
      return BREATH.escuchar((v, fase) => {
        if (inWord) inWord.style.opacity = fase === "inspire" ? "1" : "0.3";
        if (outWord) outWord.style.opacity = fase === "expire" ? "1" : "0.3";
        rise?.(-v * 16);
      }, box);
    },
    { scope: root, dependencies: [still], revertOnUpdate: true },
  );

  return (
    <div ref={root} className={`flex items-center justify-center gap-5 lg:gap-10 ${className}`}>
      <span data-inhale className="mano text-[1.9rem] opacity-30 transition-opacity duration-700 lg:text-[2.6rem]">
        {inhale}
      </span>
      <div className="relative w-[10rem] lg:w-[14rem]">
        {/* the sun she salutes, behind her */}
        <span data-sun aria-hidden="true" className="absolute top-0 right-0 aspect-square w-[26%] rounded-full bg-arena" />
        <Flow sequence={ROUND} breathed respiracion={BREATH} label={label} className="relative" />
        {/* the mat under her */}
        <span aria-hidden="true" className="mx-auto mt-1 block h-2 w-[72%] rounded-full bg-celeste" />
      </div>
      <span data-exhale className="mano text-[1.9rem] opacity-30 transition-opacity duration-700 lg:text-[2.6rem]">
        {exhale}
      </span>
    </div>
  );
}
