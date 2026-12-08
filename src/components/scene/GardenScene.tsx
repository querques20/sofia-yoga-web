"use client";

import { useRef, type ReactNode } from "react";
import { telonAbierto } from "@/lib/entrada";
import { gsap, useGSAP } from "@/lib/gsap";
import { watchOnScreen } from "@/lib/on-screen";
import { expirarAMano, inspirarAMano } from "@/lib/souffle";
import { useReducedMotion } from "@/lib/useReducedMotion";

const LEAF = "#7F9A7C";
const LEAF_LIGHT = "#8FA588";
const MOUND = "#C5D2BF";
const WOOD = "#CBB8A2";
const VIOLET = "#7A6193";
const PAGE = "#F5EFE9";
const INK = "#39463A";

type Kind = "grass" | "lavender" | "flower" | "sprig";
type PlantSpec = { kind: Kind; left: string; size: number; phone?: boolean; depth: number; flip?: boolean };

// the plants along the foot of the scene, left to right. `size` is the width in rem on a computer; a phone shows
// the ones marked, smaller. The middle stays low so the button above it keeps its air
const PLANTS: PlantSpec[] = [
  { kind: "grass", left: "-1%", size: 8, phone: true, depth: 1.5 },
  { kind: "lavender", left: "5%", size: 9, depth: 1.8, flip: true },
  { kind: "sprig", left: "27%", size: 7, depth: 1.4 },
  { kind: "lavender", left: "33%", size: 8, phone: true, depth: 1.9 },
  { kind: "flower", left: "40%", size: 7, phone: true, depth: 1.6 },
  { kind: "grass", left: "46%", size: 6, depth: 1.3, flip: true },
  { kind: "flower", left: "52%", size: 6, depth: 1.7, flip: true },
  { kind: "lavender", left: "58%", size: 9, phone: true, depth: 1.9, flip: true },
  { kind: "sprig", left: "65%", size: 7, depth: 1.4, flip: true },
  { kind: "grass", left: "92%", size: 8, phone: true, depth: 1.5, flip: true },
];

/** one head of lavender: small buds going up a stem, drawn from its foot */
function Spike({ x, y, turn }: { x: number; y: number; turn: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`} fill={VIOLET}>
      <ellipse cx="-3" cy="0" rx="3.4" ry="4.8" />
      <ellipse cx="3" cy="-6" rx="3.4" ry="4.8" />
      <ellipse cx="-3" cy="-12" rx="3.2" ry="4.6" />
      <ellipse cx="3" cy="-18" rx="3" ry="4.4" />
      <ellipse cx="-2" cy="-24" rx="2.8" ry="4.2" />
      <ellipse cx="0.5" cy="-31" rx="2.4" ry="4.2" />
    </g>
  );
}

function Plant({ kind }: { kind: Kind }) {
  if (kind === "grass") {
    return (
      <>
        <path d="M40 150 C 36 112 28 82 14 58 C 32 80 42 112 46 150 Z" fill={LEAF} />
        <path d="M42 150 C 42 104 46 70 56 38 C 54 72 52 108 50 150 Z" fill={LEAF_LIGHT} />
        <path d="M38 150 C 30 124 20 106 4 94 C 22 102 36 122 44 150 Z" fill={LEAF_LIGHT} />
        <path d="M44 150 C 48 118 58 96 74 80 C 62 100 54 122 50 150 Z" fill={LEAF} />
      </>
    );
  }
  if (kind === "lavender") {
    return (
      <>
        <g fill="none" stroke={LEAF} strokeWidth="2.4" strokeLinecap="round">
          <path d="M40 150 C 40 114 38 86 34 58" />
          <path d="M42 150 C 48 120 54 98 62 74" />
          <path d="M38 150 C 32 124 24 104 14 86" />
        </g>
        <path d="M40 150 C 30 138 22 134 12 134 C 22 140 30 146 38 150 Z" fill={LEAF_LIGHT} />
        <path d="M42 150 C 52 138 60 134 70 136 C 60 140 52 146 44 150 Z" fill={LEAF_LIGHT} />
        <Spike x={34} y={56} turn={-4} />
        <Spike x={62} y={72} turn={18} />
        <Spike x={14} y={84} turn={-24} />
      </>
    );
  }
  if (kind === "sprig") {
    return (
      <>
        <path d="M40 150 C 38 112 40 80 46 48" fill="none" stroke={LEAF} strokeWidth="3" strokeLinecap="round" />
        <g fill={LEAF}>
          <path d="M40 120 C 18 116 6 100 4 82 C 24 84 38 100 40 120 Z" />
          <path d="M42 96 C 60 86 66 68 62 50 C 46 58 38 78 42 96 Z" />
        </g>
        <g fill={LEAF_LIGHT}>
          <path d="M41 138 C 60 134 72 120 74 104 C 56 106 43 120 41 138 Z" />
          <path d="M42 76 C 26 68 20 52 22 36 C 38 42 44 58 42 76 Z" />
          <path d="M46 50 C 54 40 56 28 52 16 C 44 24 42 38 46 50 Z" />
        </g>
        <g fill="none" stroke={INK} strokeWidth="1.2" strokeLinecap="round" opacity="0.18">
          <path d="M38 118 C 28 110 16 98 8 86" />
          <path d="M43 94 C 50 82 56 68 60 54" />
          <path d="M43 136 C 54 128 64 118 71 107" />
        </g>
      </>
    );
  }
  return (
    <>
      <path d="M40 150 C 42 118 40 92 38 66" fill="none" stroke={LEAF} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M40 124 C 24 120 14 108 12 94 C 28 96 38 108 40 124 Z" fill={LEAF_LIGHT} />
      <path d="M41 108 C 56 102 64 90 64 76 C 50 80 42 92 41 108 Z" fill={LEAF} />
      {/* Sofia's flower, on a stem: the one that turns when it is touched */}
      <g transform="translate(38 44)">
        <g className="garden-bloom" fill={PAGE} stroke={VIOLET} strokeWidth="2.2">
          <ellipse cx="0" cy="-17" rx="8" ry="16" />
          <ellipse cx="0" cy="-17" rx="8" ry="16" transform="rotate(60)" />
          <ellipse cx="0" cy="-17" rx="8" ry="16" transform="rotate(120)" />
          <ellipse cx="0" cy="-17" rx="8" ry="16" transform="rotate(180)" />
          <ellipse cx="0" cy="-17" rx="8" ry="16" transform="rotate(240)" />
          <ellipse cx="0" cy="-17" rx="8" ry="16" transform="rotate(300)" />
          <circle r="4.5" fill={VIOLET} stroke="none" />
        </g>
      </g>
    </>
  );
}

/** the house under its tree, on its mound. After the birth, a line of small washing hangs beside it */
function Home({ babyClothes }: { babyClothes: boolean }) {
  return (
    <svg viewBox="0 0 560 460" className="h-full w-full overflow-visible">
      {/* the mound runs on past both sides of the drawing: it ended in a straight cut at the left, in view when
          the pointer shifted the house (owner, 2026-12-04) */}
      <path d="M-320 460 L -320 426 C -210 426 -70 440 0 408 C 70 376 170 362 280 368 C 390 374 480 394 560 428 C 620 452 680 460 740 460 Z" fill={MOUND} />
      <g className="garden-tree">
        <path d="M96 396 C 100 332 104 272 110 214 L 128 214 C 126 272 128 332 134 396 Z" fill={WOOD} />
        <g fill="none" stroke={WOOD} strokeWidth="7" strokeLinecap="round">
          <path d="M112 286 C 96 266 84 250 76 230" />
          <path d="M124 266 C 140 250 152 236 160 218" />
        </g>
        <g className="garden-canopy">
          <ellipse cx="58" cy="206" rx="58" ry="46" transform="rotate(24 58 206)" fill={MOUND} />
          <ellipse cx="118" cy="150" rx="104" ry="92" transform="rotate(-14 118 150)" fill="#A9BCA1" />
          <ellipse cx="188" cy="196" rx="58" ry="44" transform="rotate(-18 188 196)" fill={LEAF_LIGHT} opacity="0.9" />
          <ellipse cx="152" cy="90" rx="66" ry="50" transform="rotate(12 152 90)" fill={MOUND} />
          <g fill={LEAF} opacity="0.75">
            <path d="M92 150 C 72 142 64 126 66 110 C 84 116 92 132 92 150 Z" />
            <path d="M100 138 C 116 130 122 114 120 98 C 104 106 98 122 100 138 Z" />
            <path d="M168 214 C 186 208 196 194 196 178 C 180 184 170 198 168 214 Z" />
            <path d="M48 222 C 32 216 24 204 24 190 C 40 194 48 208 48 222 Z" />
          </g>
        </g>
      </g>

      {/* the smoke goes up from the chimney */}
      <g fill="#DDE4D9">
        <circle className="garden-smoke" cx="399" cy="172" r="9" />
        <circle className="garden-smoke" cx="399" cy="172" r="9" />
        <circle className="garden-smoke" cx="399" cy="172" r="9" />
      </g>
      <rect x="386" y="184" width="26" height="54" rx="3" fill="#D8C5B0" />
      <rect x="382" y="180" width="34" height="9" rx="3" fill={WOOD} />

      <rect x="236" y="266" width="200" height="134" fill="#E6D8C7" />
      <rect x="236" y="266" width="200" height="16" fill={INK} opacity="0.1" />
      <path d="M212 272 L 250 204 C 252 200 256 198 261 198 L 411 198 C 416 198 420 200 422 204 L 460 272 Z" fill="#6F8A70" />
      <g fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" opacity="0.16">
        <path d="M244 222 H 428" />
        <path d="M232 246 H 440" />
      </g>

      {/* the windows, each with its box of flowers */}
      <g>
        <rect x="256" y="302" width="42" height="44" rx="5" fill="#DBE9EF" />
        <path d="M277 302 V 346 M 256 324 H 298" fill="none" stroke={PAGE} strokeWidth="3" />
        <rect x="251" y="346" width="52" height="9" rx="3" fill={WOOD} />
        <g fill={LEAF}>
          <ellipse cx="262" cy="343" rx="6" ry="4" />
          <ellipse cx="278" cy="342" rx="7" ry="4.5" />
          <ellipse cx="293" cy="343" rx="6" ry="4" />
        </g>
        <g fill={VIOLET}>
          <circle cx="260" cy="339" r="2.6" />
          <circle cx="271" cy="337" r="2.6" />
          <circle cx="284" cy="338" r="2.6" />
          <circle cx="295" cy="339" r="2.4" />
        </g>
      </g>
      <g>
        <rect x="376" y="302" width="42" height="44" rx="5" fill="#DBE9EF" />
        <path d="M397 302 V 346 M 376 324 H 418" fill="none" stroke={PAGE} strokeWidth="3" />
        <rect x="371" y="346" width="52" height="9" rx="3" fill={WOOD} />
        <g fill={LEAF}>
          <ellipse cx="382" cy="343" rx="6" ry="4" />
          <ellipse cx="398" cy="342" rx="7" ry="4.5" />
          <ellipse cx="413" cy="343" rx="6" ry="4" />
        </g>
        <g fill={VIOLET}>
          <circle cx="380" cy="339" r="2.6" />
          <circle cx="391" cy="337" r="2.6" />
          <circle cx="404" cy="338" r="2.6" />
          <circle cx="415" cy="339" r="2.4" />
        </g>
      </g>

      {/* the door, and her rolled mat against the wall */}
      <path d="M316 400 L 316 334 C 316 318 327 308 336 308 C 345 308 356 318 356 334 L 356 400 Z" fill={VIOLET} />
      <circle cx="348" cy="360" r="2.6" fill={PAGE} />
      <g transform="rotate(7 306 398)">
        <rect x="300" y="332" width="13" height="66" rx="6.5" fill="#A4C8D8" />
        <ellipse cx="306.5" cy="335" rx="6.5" ry="3.4" fill={PAGE} opacity="0.6" />
      </g>
      <rect x="306" y="398" width="60" height="8" rx="3" fill="#D8C5B0" />
      <g fill={PAGE} opacity="0.85">
        <ellipse cx="342" cy="415" rx="15" ry="4.5" />
        <ellipse cx="362" cy="428" rx="17" ry="5" />
        <ellipse cx="392" cy="441" rx="19" ry="5.5" />
      </g>

      {/* the fence */}
      <g fill={PAGE}>
        <rect x="456" y="378" width="6" height="30" rx="3" />
        <rect x="478" y="381" width="6" height="30" rx="3" />
        <rect x="500" y="385" width="6" height="30" rx="3" />
      </g>
      <path d="M452 388 C 472 390 492 394 510 399" fill="none" stroke={PAGE} strokeWidth="3" strokeLinecap="round" />

      {babyClothes && (
        <g>
          <rect x="520" y="296" width="7" height="124" rx="3" fill={WOOD} />
          <path d="M436 298 Q 480 322 523 304" fill="none" stroke={INK} strokeWidth="1.4" opacity="0.45" />
          <g transform="translate(462 308)">
            <path
              className="garden-hung"
              d="M-9 0 L -4 0 Q 0 4 4 0 L 9 0 L 14 6 L 10 10 L 8 8 L 8 23 L -8 23 L -8 8 L -10 10 L -14 6 Z"
              fill="#A4C8D8"
            />
          </g>
          <g transform="translate(488 312)">
            <g className="garden-hung">
              <rect x="-8" y="0" width="16" height="20" rx="1.5" fill="#DDE4D9" />
              <g fill={VIOLET} opacity="0.6">
                <circle cx="-3" cy="6" r="1.2" />
                <circle cx="3" cy="11" r="1.2" />
                <circle cx="-2" cy="16" r="1.2" />
              </g>
            </g>
          </g>
          <g transform="translate(507 309)">
            <g className="garden-hung" fill="#B9A8C9">
              <path d="M-6 0 L -1.5 0 L -1.5 9 Q -1.5 12 -5 12 L -8 12 Q -9 9 -6 8 Z" />
              <path d="M2 0 L 6.5 0 L 6.5 9 Q 6.5 12 3 12 L 0 12 Q -1 9 2 8 Z" />
            </g>
          </g>
        </g>
      )}
    </svg>
  );
}

type Props = {
  /** her drawing, on a `0 0 400 520` canvas; with `wide`, one that lies wide (the warrior on her mat, `0 0 560 420`) */
  children: ReactNode;
  /** the washing line with the baby's clothes, on the page after the birth */
  babyClothes?: boolean;
  /** the drawing lies wide: its box is wider and lower, so the mat rests on the near hill (the classes page) */
  wide?: boolean;
};

/**
 * The opening scene of the prenatal and postnatal pages, after stayveluwe.com (owner's pick, 2026-12-04): the
 * title stands in the middle and a drawn place goes round it, from the house on the left, along the plants at
 * the foot, up to her on the right. The same place on both pages, so going from one to the other reads as time
 * passing. The plants lean when they are touched, she breathes in for as long as she is pressed and out when
 * let go (the breath is the site's: `lib/souffle.ts`), the pointer shifts the planes a little, the sun goes down
 * with the scroll. Decoration: only her drawing is announced
 */
export function GardenScene({ children, babyClothes = false, wide = false }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();

  useGSAP(
    (_, contextSafe) => {
      const scene = root.current;
      if (!scene) return;
      // what sways on its own rests while the scene is off screen
      const unwatch = watchOnScreen(scene, (onScreen) => scene.classList.toggle("garden-rest", !onScreen));
      if (still) return unwatch;
      const q = gsap.utils.selector(scene);

      gsap.set(q(".entra"), { visibility: "visible" });
      const entrance = gsap
        .timeline({ paused: true, defaults: { ease: "power3.out" } })
        .from(q(".garden-sun"), { scale: 0.7, opacity: 0, duration: 1.6 }, 0)
        .from(q(".garden-far"), { yPercent: 30, opacity: 0, duration: 1.2 }, 0)
        .from(q(".garden-near"), { yPercent: 70, duration: 1.1 }, 0.1)
        .from(q(".garden-home"), { yPercent: 8, opacity: 0, duration: 1.2 }, 0.25)
        .from(q(".garden-plant"), { scaleY: 0, opacity: 0, transformOrigin: "50% 100%", duration: 0.9, stagger: 0.06, ease: "back.out(1.6)" }, 0.5);
      // while the entrance curtain is closed everything waits at its start
      entrance.progress(0.001).pause();
      let alive = true;
      telonAbierto().then(
        contextSafe!(() => {
          if (alive) entrance.play(0);
        }),
      );

      gsap.to(q(".garden-sun-body"), {
        yPercent: 90,
        ease: "none",
        // the scene waits in place while the leaves rise over it, so the sun goes by the page's own first screen
        scrollTrigger: { start: 0, end: () => window.innerHeight, scrub: 0.6 },
      });

      const mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      // touching a plant: its flower turns a petal round. Under a finger it also leans away and swings back; with
      // a mouse it leans with the pointer instead (below)
      const touch = contextSafe!((event: PointerEvent) => {
        const plant = (event.target as Element).closest<SVGSVGElement>(".garden-plant");
        if (!plant || entrance.isActive()) return;
        const blooms = plant.querySelectorAll(".garden-bloom");
        if (blooms.length && !gsap.isTweening(blooms[0])) gsap.to(blooms, { rotation: "+=60", transformOrigin: "50% 50%", duration: 1, ease: "back.out(2.2)" });
        // it is the plant's spot that leans, never the drawing: half the drawings are mirrored, and GSAP reads a
        // mirrored one as turned half round and flipped, so bringing its turn to 0 stood it on its head
        const spot = plant.parentElement;
        if (mouse || !spot || gsap.isTweening(spot)) return;
        const box = spot.getBoundingClientRect();
        const side = event.clientX < box.left + box.width / 2 ? 1 : -1;
        gsap
          .timeline()
          .to(spot, { rotation: 10 * side, transformOrigin: "50% 100%", duration: 0.22, ease: "power2.out" })
          .to(spot, { rotation: 0, duration: 1.6, ease: "elastic.out(1.1, 0.28)" });
      });
      scene.addEventListener("pointerover", touch);

      // pressing her: she breathes in while held, and out when let go, wherever the pointer is by then
      const [figure] = q(".garden-figure");
      let held = false;
      const press = () => {
        held = true;
        inspirarAMano();
      };
      const release = () => {
        if (!held) return;
        held = false;
        expirarAMano();
      };
      figure.addEventListener("pointerdown", press);
      window.addEventListener("pointerup", release);
      window.addEventListener("pointercancel", release);

      // with a mouse, the planes shift a little against the pointer: the near ones more
      const planes = q("[data-depth]").map((plane) => ({
        move: gsap.quickTo(plane, "x", { duration: 0.9, ease: "power3.out" }),
        depth: Number((plane as HTMLElement).dataset.depth),
      }));
      // and each plant leans away from the pointer while it is near, more the nearer, and stands up again as
      // it goes (owner, 2026-12-04: the grass should answer to the mouse, not fall over once it is touched)
      const plants = mouse
        ? gsap.utils.toArray<HTMLElement>(".garden-spot", scene).map((spot) => ({
            spot,
            lean: gsap.quickTo(spot, "rotation", { duration: 0.7, ease: "power3.out" }),
          }))
        : [];
      if (mouse) gsap.set(q(".garden-spot"), { transformOrigin: "50% 100%" });
      const shift = (event: PointerEvent) => {
        // nothing to move while the scene is off screen: the listener is the window's, for the whole page
        if (scene.classList.contains("garden-rest")) return;
        const from = event.clientX / window.innerWidth - 0.5;
        planes.forEach(({ move, depth }) => move(-from * depth * 14));
        if (entrance.isActive()) return;
        plants.forEach(({ spot, lean }) => {
          const box = spot.getBoundingClientRect();
          const dx = box.left + box.width / 2 - event.clientX;
          const dy = box.top + box.height / 2 - event.clientY;
          const near = Math.max(0, 1 - Math.hypot(dx, dy * 0.6) / (Math.max(box.width, 90) * 1.7));
          lean((dx < 0 ? -1 : 1) * near * 14);
        });
      };
      if (mouse) window.addEventListener("pointermove", shift, { passive: true });

      return () => {
        alive = false;
        unwatch();
        scene.removeEventListener("pointerover", touch);
        figure.removeEventListener("pointerdown", press);
        window.removeEventListener("pointerup", release);
        window.removeEventListener("pointercancel", release);
        release();
        window.removeEventListener("pointermove", shift);
      };
    },
    { scope: root, dependencies: [still], revertOnUpdate: true },
  );

  return (
    <div ref={root} className="garden pointer-events-none absolute inset-0">
      <div aria-hidden="true" className="absolute inset-0">
        <div className="garden-sun entra absolute top-[57svh] left-[7%] aspect-square w-[5rem] lg:top-[13svh] lg:right-[4%] lg:left-auto lg:w-[clamp(9rem,13vw,12rem)]" data-depth="0.4">
          <div className="garden-sun-body h-full w-full rounded-full bg-arena" />
        </div>
        <svg className="garden-cloud absolute top-[19svh] left-[6%] hidden w-[clamp(6rem,13vw,11rem)] lg:block" viewBox="0 0 200 70">
          <path d="M22 62 C 4 62 2 40 20 38 C 22 20 48 14 60 28 C 70 8 106 8 114 30 C 134 22 152 36 146 50 C 166 50 168 62 154 62 Z" fill="#DBE9EF" />
        </svg>

        {/* the two hills are wider than the screen: shifted by the pointer, their end never comes into view */}
        <svg className="garden-far entra absolute bottom-0 -left-6 h-[30svh] w-[calc(100%+3rem)] lg:h-[38svh]" viewBox="0 0 1440 300" preserveAspectRatio="none" data-depth="0.5">
          <path d="M0 300 L 0 150 C 180 80 360 60 560 110 C 760 160 900 150 1080 96 C 1220 56 1340 70 1440 110 L 1440 300 Z" fill="#DDE4D9" />
        </svg>
        <div className="garden-home entra absolute bottom-[7svh] -left-[9%] aspect-[560/460] h-[25svh] lg:bottom-[11svh] lg:left-[1%] lg:h-[46svh]" data-depth="0.9">
          <Home babyClothes={babyClothes} />
        </div>
        <svg className="garden-near entra absolute bottom-0 -left-6 h-[11svh] w-[calc(100%+3rem)] lg:h-[15svh]" viewBox="0 0 1440 140" preserveAspectRatio="none" data-depth="1.2">
          <path d="M-40 140 L -40 60 C 240 20 480 16 720 44 C 960 72 1200 60 1480 24 L 1480 140 Z" fill="#A9BCA1" />
        </svg>
      </div>

      <div
        className={`garden-figure pointer-events-auto absolute z-10 cursor-pointer touch-manipulation select-none ${
          wide
            ? "-right-[10%] bottom-[7svh] aspect-[560/420] h-[30svh] lg:right-[3%] lg:bottom-[10svh] lg:h-[48svh]"
            : "-right-[10%] bottom-[4svh] aspect-[400/520] h-[42svh] lg:right-[1%] lg:bottom-[6svh] lg:h-[66svh]"
        }`}
      >
        {children}
      </div>

      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0">
        {PLANTS.map((plant) => (
          <div
            key={plant.left}
            className={`garden-spot absolute bottom-0 ${plant.phone ? "" : "hidden lg:block"}`}
            style={{ left: plant.left, "--size": plant.size } as React.CSSProperties}
            data-depth={plant.depth}
          >
            <svg viewBox="0 0 80 150" className={`garden-plant entra pointer-events-auto block w-full overflow-visible ${plant.flip ? "-scale-x-100" : ""}`}>
              <g className="garden-sway">
                <Plant kind={plant.kind} />
              </g>
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}
