"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { watchOnScreen } from "@/lib/on-screen";
import { useReducedMotion } from "@/lib/useReducedMotion";

type Kind = "sprig" | "grass" | "broad";

// one silhouette of a plant, in the colour of its row, drawn from its foot at the middle of the bottom edge
function Frond({ kind }: { kind: Kind }) {
  if (kind === "grass") {
    return (
      <>
        <path d="M56 160 C 50 110 38 64 14 22 C 42 60 58 110 66 160 Z" />
        <path d="M60 160 C 60 100 66 50 82 6 C 80 56 76 110 72 160 Z" />
        <path d="M52 160 C 40 124 24 98 2 80 C 28 92 48 122 62 160 Z" />
        <path d="M66 160 C 72 120 88 92 114 70 C 96 96 84 124 76 160 Z" />
      </>
    );
  }
  if (kind === "broad") {
    return (
      <>
        <path d="M60 160 C 18 126 14 60 60 6 C 106 60 102 126 60 160 Z" />
        <path d="M60 150 C 59 110 60 70 60 30" fill="none" stroke="#39463A" strokeWidth="2" strokeLinecap="round" opacity="0.12" />
      </>
    );
  }
  return (
    <>
      <path d="M60 160 C 58 120 60 80 64 30" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path d="M60 132 C 30 128 12 108 10 84 C 38 86 58 106 60 132 Z" />
      <path d="M61 104 C 88 96 100 74 98 50 C 72 58 58 80 61 104 Z" />
      <path d="M62 78 C 40 70 30 50 32 28 C 54 36 64 56 62 78 Z" />
      <path d="M60 146 C 86 144 104 128 108 108 C 82 108 62 124 60 146 Z" />
      <path d="M64 52 C 76 40 80 22 74 4 C 62 16 58 36 64 52 Z" />
    </>
  );
}

// a row of plants across the width: which plant, how far it leans, how tall it stands against its neighbours
const ROW: { kind: Kind; lean: number; tall: number }[] = [
  { kind: "sprig", lean: -8, tall: 1 },
  { kind: "broad", lean: 6, tall: 0.82 },
  { kind: "grass", lean: -3, tall: 1.08 },
  { kind: "sprig", lean: 10, tall: 0.9 },
  { kind: "broad", lean: -12, tall: 1.02 },
  { kind: "grass", lean: 4, tall: 0.86 },
  { kind: "sprig", lean: -5, tall: 1.1 },
  { kind: "broad", lean: 9, tall: 0.9 },
  { kind: "sprig", lean: -10, tall: 0.96 },
  { kind: "grass", lean: 5, tall: 1.04 },
  { kind: "broad", lean: -6, tall: 0.84 },
  { kind: "sprig", lean: 7, tall: 1 },
];

/** a row of plants standing side by side, overlapping; `from` shifts which plant comes first so rows differ */
function Hedge({ from, hanging = false }: { from: number; hanging?: boolean }) {
  const plants = [...ROW.slice(from), ...ROW.slice(0, from)];
  return (
    <div className={`flex justify-center ${hanging ? "items-start" : "items-end"}`}>
      {plants.map((plant, i) => (
        <svg
          key={`${plant.kind}${plant.lean}${plant.tall}`}
          viewBox="0 0 120 160"
          className={`-mx-[2.2vw] w-[13vw] min-w-[7rem] shrink-0 overflow-visible fill-current ${hanging ? "curtain-hang" : ""} ${i % 2 ? "max-lg:hidden" : ""}`}
          style={{ rotate: `${hanging ? 180 + plant.lean : plant.lean}deg`, scale: plant.tall, transformOrigin: hanging ? "50% 50%" : "50% 100%" }}
        >
          <Frond kind={plant.kind} />
        </svg>
      ))}
    </div>
  );
}

/**
 * What comes between the opening scene and the page: a wave of leaves, after stayveluwe.com's band of foliage
 * (measured 2026-12-04: 950 px tall, it scrolls with the page). The scene waits behind (it is sticky) while
 * three rows of plants rise over it, each a little behind the one in front, then a green band, and under it
 * the plain page, with leaves hanging from its top edge. The busy garden leaves and the quiet page arrives.
 * Decoration: nothing here is announced
 */
export function LeafCurtain() {
  const root = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();

  useGSAP(
    () => {
      const curtain = root.current;
      if (!curtain) return;
      const unwatch = watchOnScreen(curtain, (onScreen) => curtain.classList.toggle("garden-rest", !onScreen));
      if (still) return unwatch;
      const q = gsap.utils.selector(curtain);
      // the rows behind start lower and catch up: the hedge thickens as it comes
      const rise = { trigger: curtain, start: "top bottom", end: "top 35%", scrub: 0.4 };
      gsap.fromTo(q(".curtain-back"), { yPercent: 46 }, { yPercent: 0, ease: "none", scrollTrigger: rise });
      gsap.fromTo(q(".curtain-mid"), { yPercent: 24 }, { yPercent: 0, ease: "none", scrollTrigger: rise });
      return unwatch;
    },
    { scope: root, dependencies: [still], revertOnUpdate: true },
  );

  return (
    <div ref={root} aria-hidden="true" className="leaf-curtain pointer-events-none relative z-10 overflow-x-clip">
      <div className="curtain-back relative text-[#C5D2BF]">
        <Hedge from={0} />
        <div className="absolute inset-x-0 top-full h-[30svh] bg-current" />
      </div>
      <div className="curtain-mid relative -mt-[13svh] text-[#A9BCA1]">
        <Hedge from={5} />
        <div className="absolute inset-x-0 top-full h-[30svh] bg-current" />
      </div>
      <div className="relative -mt-[13svh] text-[#7F9A7C]">
        <Hedge from={9} />
        <div className="h-[24svh] bg-current lg:h-[34svh]" />
      </div>
      {/* the plain page, with the last leaves hanging from its top edge */}
      <div className="relative h-[58svh] bg-pagina lg:h-[40svh]">
        <div className="absolute inset-x-0 -top-px text-[#7F9A7C]">
          <Hedge from={3} hanging />
        </div>
        <div className="absolute inset-x-[8%] -top-[3svh] text-[#A9BCA1]">
          <Hedge from={7} hanging />
        </div>
      </div>
    </div>
  );
}
