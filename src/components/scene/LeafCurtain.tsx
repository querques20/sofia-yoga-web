"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { watchOnScreen } from "@/lib/on-screen";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Bloom } from "./Bloom";
import { Frond, type Kind } from "./Frond";

// how far down each plant of a row stands, turn about, so their feet are not on one line (% of its height)
const DROPS = [0, 9, 4];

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

/**
 * The top edge of a mass of green: a line of uneven mounds, never a straight one. It sits on top of the fill it
 * belongs to, in the same colour
 */
function Mounds({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1200 60"
      preserveAspectRatio="none"
      className={`absolute inset-x-0 bottom-full -mb-px h-[5svh] w-full fill-current ${flip ? "-scale-x-100" : ""}`}
    >
      <path d="M0 60 L 0 34 C 40 10 90 8 140 26 C 180 40 220 14 280 12 C 340 10 370 36 430 30 C 480 24 520 4 590 10 C 650 16 680 38 740 32 C 800 26 830 8 900 12 C 960 16 990 40 1050 30 C 1100 22 1150 6 1200 20 L 1200 60 Z" />
    </svg>
  );
}

/** a row of plants standing side by side, overlapping; `from` shifts which plant comes first so rows differ.
 *  `unfolds`: its plants are the ones that open as the row comes (`curtain-leaf`) */
function Hedge({ from, unfolds = false }: { from: number; unfolds?: boolean }) {
  const plants = [...ROW.slice(from), ...ROW.slice(0, from)];
  return (
    <div className="flex items-end justify-center">
      {plants.map((plant, i) => (
        <svg
          key={`${plant.kind}${plant.lean}${plant.tall}`}
          viewBox="0 0 120 160"
          className={`-mx-[2.2vw] w-[13vw] min-w-[7rem] shrink-0 overflow-visible fill-current ${i % 2 ? "max-lg:hidden" : ""}`}
          style={{ rotate: `${plant.lean}deg`, scale: plant.tall, translate: `0 ${DROPS[i % 3]}%`, transformOrigin: "50% 100%" }}
        >
          {unfolds ? (
            <g className="curtain-leaf">
              <Frond kind={plant.kind} />
            </g>
          ) : (
            <Frond kind={plant.kind} />
          )}
        </svg>
      ))}
    </div>
  );
}

/**
 * What comes between the opening scene and the page: a wave of leaves, after stayveluwe.com's band of foliage
 * (measured 2026-12-04: 950 px tall, it scrolls with the page). The scene waits behind (it is sticky) while
 * three rows of plants rise over it, each a little behind the one in front, then the thick of the hedge, and
 * under it the plain page: the hedge ends in one soft wave and nothing hangs from it. No edge of green is a straight line: each
 * mass ends in uneven mounds (`Mounds`) and the plants of a row do not stand on one line. As the rows come their plants
 * open from the foot, the middle ones first, and her flowers open in the thick of it (owner, 2026-12-04: a
 * smoother, prettier passage). The busy garden leaves and the quiet page arrives.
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
      const rise = { trigger: curtain, start: "top bottom", end: "top 30%", scrub: 0.7 };
      gsap.fromTo(q(".curtain-back"), { yPercent: 46 }, { yPercent: 0, ease: "none", scrollTrigger: rise });
      gsap.fromTo(q(".curtain-mid"), { yPercent: 24 }, { yPercent: 0, ease: "none", scrollTrigger: rise });
      // and each plant of the three rows opens from its foot as its row comes, bent outwards and short at first,
      // the middle ones before the sides: the hedge swells like a wave, it does not rise as a block
      q(".curtain-row").forEach((row) => {
        const leaves = row.querySelectorAll(".curtain-leaf");
        gsap.fromTo(
          leaves,
          { scaleY: 0.4, rotation: (i: number) => (i < leaves.length / 2 ? -18 : 18), svgOrigin: "60 160" },
          { scaleY: 1, rotation: 0, ease: "power2.out", stagger: { each: 0.07, from: "center" }, scrollTrigger: rise },
        );
      });
      // her flowers open one after the other when the thick of the hedge gets there
      gsap.fromTo(
        q(".curtain-bloom"),
        { scale: 0, rotation: -120 },
        { scale: 1, rotation: 0, ease: "back.out(1.6)", stagger: 0.12, scrollTrigger: { trigger: q(".curtain-thick")[0], start: "top 92%", end: "top 38%", scrub: 0.7 } },
      );
      return unwatch;
    },
    { scope: root, dependencies: [still], revertOnUpdate: true },
  );

  return (
    <div ref={root} aria-hidden="true" className="leaf-curtain pointer-events-none relative z-10 overflow-x-clip">
      <div className="curtain-back curtain-row relative text-[#C5D2BF]">
        <Hedge from={0} unfolds />
        <div className="absolute inset-x-0 top-[84%] h-[44svh] bg-current">
          <Mounds />
        </div>
      </div>
      <div className="curtain-mid curtain-row relative -mt-[13svh] text-[#A9BCA1]">
        <Hedge from={5} unfolds />
        <div className="absolute inset-x-0 top-[84%] h-[44svh] bg-current">
          <Mounds flip />
        </div>
      </div>
      <div className="relative -mt-[13svh] text-[#7F9A7C]">
        <div className="curtain-row relative">
          <Hedge from={9} unfolds />
          <div className="absolute inset-x-0 top-[84%] bottom-0 bg-current">
            <Mounds />
          </div>
        </div>
        {/* the thick of the hedge: leaves on leaves in close greens, and a few of her flowers, so it is never a
            flat band. It reaches a little under the page's top edge and ends there in an uneven line (the clip
            below) */}
        <div className="curtain-thick relative z-10 -mb-[6svh] h-[30svh] bg-current lg:h-[40svh]" style={{ clipPath: "url(#hedge-edge)" }}>
          <div className="absolute inset-x-0 -top-[9svh] text-[#6F8C6D]">
            <Hedge from={2} />
          </div>
          <div className="absolute -inset-x-[5%] top-0 text-[#8CA688]">
            <Hedge from={6} />
          </div>
          <div className="absolute inset-x-[3%] top-[9svh] text-[#748F71]">
            <Hedge from={10} />
          </div>
          <div className="absolute -inset-x-[2%] top-[16svh] text-[#6B8869]">
            <Hedge from={4} />
          </div>
          <Bloom className="curtain-bloom top-[16%] left-[14%] w-9 lg:w-12" />
          <Bloom className="curtain-bloom top-[45%] left-[47%] w-7 lg:w-10" />
          <Bloom className="curtain-bloom top-[22%] right-[12%] w-8 lg:w-11" />
          <Bloom className="curtain-bloom top-[58%] left-[27%] w-10 max-lg:hidden" />
          <Bloom className="curtain-bloom top-[52%] right-[26%] w-8 max-lg:hidden" />
        </div>
        <svg width="0" height="0" className="absolute">
          <clipPath id="hedge-edge" clipPathUnits="objectBoundingBox">
            <path d="M-0.1 -1 L 1.1 -1 L 1.1 0.93 C 1.05 0.99 1 0.9 0.95 0.9 C 0.9 0.9 0.87 0.98 0.82 0.99 C 0.77 1 0.74 0.91 0.68 0.9 C 0.62 0.89 0.6 0.97 0.54 0.98 C 0.48 0.99 0.45 0.9 0.4 0.9 C 0.34 0.9 0.32 0.99 0.26 0.99 C 0.2 0.99 0.18 0.91 0.12 0.9 C 0.07 0.89 0.03 0.96 -0.1 0.97 Z" />
          </clipPath>
        </svg>
      </div>
      {/* the plain page: nothing hangs from the hedge, its wave is the whole of the edge (owner, 2026-12-04) */}
      <div className="relative h-[54svh] bg-pagina lg:h-[24svh]" />
    </div>
  );
}
