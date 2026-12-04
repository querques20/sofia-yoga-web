"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/useReducedMotion";

// `stops`: where each flower goes. `quiet`: the stretches the path leaves alone (a stop with only its words)
type Geometry = { width: number; height: number; stops: number[]; quiet: [number, number][] };
type Mark = { x: number; y: number; turn: number; flower: boolean };

// from this width the path runs down the middle, between the two columns of a stop; under it, down the left edge
const WIDE = 1024;
// how far under a stop's top edge its flower sits
const FLOWER_DROP = 28;
const STONE = "#E2D4C1";
const VIOLET = "#7A6193";
const PAGE = "#F5EFE9";

/** the stones and the flowers of the path for a page of this size, top to bottom */
function trail({ width, height, stops, quiet }: Geometry): Mark[] {
  const wide = width >= WIDE;
  const middle = wide ? width / 2 : 27;
  const swing = wide ? 42 : 6;
  const wave = wide ? 620 : 320;
  const step = wide ? 46 : 36;
  const clear = wide ? 50 : 34;
  const across = (y: number) => middle + swing * Math.sin((y / wave) * Math.PI * 2);
  const marks: Mark[] = stops.map((y) => ({ x: across(y), y, turn: 0, flower: true }));
  for (let y = step / 2, i = 0; y < height - step / 2; y += step, i++) {
    if (stops.some((stop) => Math.abs(stop - y) < clear) || quiet.some(([from, to]) => y > from && y < to)) continue;
    marks.push({ x: across(y) + (i % 2 ? 5 : -5), y, turn: i % 2 ? 10 : -8, flower: false });
  }
  return marks.sort((a, b) => a.y - b.y);
}

/**
 * The path the prenatal and postnatal pages are told along (owner, 2026-12-04): the stepping stones that leave
 * the house's door in the opening scene go on down the page, and Sofia's flower marks each stop (`StoryStop`).
 * A stone appears when the reader gets to it, once, and a flower opens. A stop's sentence rises line by line and
 * what follows it shows after. Decoration: the path is not announced. It is drawn from the page's own size, so
 * it follows whatever the stops hold
 */
export function StoryPath({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const [geometry, setGeometry] = useState<Geometry | null>(null);

  useEffect(() => {
    const story = root.current;
    if (!story) return;
    const measure = () => {
      const box = story.getBoundingClientRect();
      const stops: number[] = [];
      const quiet: [number, number][] = [];
      story.querySelectorAll<HTMLElement>("[data-stop]").forEach((stop) => {
        const at = stop.getBoundingClientRect();
        if (stop.dataset.stop === "quiet") quiet.push([Math.round(at.top - box.top) - 40, Math.round(at.bottom - box.top) - 60]);
        else stops.push(Math.round(at.top - box.top) + FLOWER_DROP);
      });
      const next = { width: Math.round(box.width), height: Math.round(box.height), stops, quiet };
      setGeometry((now) => (now && JSON.stringify(now) === JSON.stringify(next) ? now : next));
    };
    const watcher = new ResizeObserver(measure);
    watcher.observe(story);
    return () => watcher.disconnect();
  }, []);

  // the path: each mark shows when the reader's eye line gets to it
  useGSAP(
    () => {
      const story = root.current;
      if (!story || !geometry || still) return;
      const marks = gsap.utils.toArray<SVGGElement>(".story-mark", story);
      const heights = marks.map((mark) => Number(mark.dataset.y));
      gsap.set(marks, { scale: 0, opacity: 0, transformOrigin: "50% 50%" });
      let shown = 0;
      const reveal = (atOnce: boolean) => {
        const reach = window.innerHeight * 0.74 - story.getBoundingClientRect().top;
        let fresh = 0;
        while (shown < marks.length && heights[shown] < reach) {
          const mark = marks[shown++];
          const flower = mark.classList.contains("story-flower");
          if (atOnce) gsap.set(mark, { scale: 1, opacity: 1 });
          else if (flower) gsap.fromTo(mark, { rotation: -70 }, { scale: 1, opacity: 1, rotation: 0, duration: 1.1, ease: "back.out(2)" });
          else gsap.to(mark, { scale: 1, opacity: 1, duration: 0.55, ease: "back.out(2.2)", delay: Math.min(fresh++ * 0.05, 0.3) });
        }
      };
      // what is already behind the reader (a reload half way down, a block that grew) is there at once
      reveal(true);
      ScrollTrigger.create({ trigger: story, start: "top bottom", end: "bottom top", onUpdate: () => reveal(false) });
    },
    { scope: root, dependencies: [geometry, still], revertOnUpdate: true },
  );

  // each stop: its sentence rises line by line, then the rest shows
  useGSAP(
    () => {
      const story = root.current;
      if (!story || still) return;
      const splits: SplitText[] = [];
      gsap.utils.toArray<HTMLElement>("[data-stop]", story).forEach((stop) => {
        const said = stop.querySelectorAll<HTMLElement>(".story-say");
        const then = stop.querySelectorAll<HTMLElement>(".story-then");
        if (!said.length && !then.length) return;
        ScrollTrigger.create({
          trigger: stop,
          start: "top 66%",
          once: true,
          onEnter: () => {
            gsap.set([...said, ...then], { visibility: "visible" });
            const arrival = gsap.timeline({ defaults: { ease: "power3.out" } });
            said.forEach((sentence, i) => {
              const split = SplitText.create(sentence, { type: "lines", mask: "lines" });
              splits.push(split);
              arrival.from(split.lines, { yPercent: 108, duration: 1, stagger: 0.09 }, i * 0.15);
            });
            if (then.length) arrival.from(then, { opacity: 0, duration: 0.9, stagger: 0.14 }, said.length ? 0.45 : 0);
            arrival.add(() => splits.forEach((split) => split.revert()));
          },
        });
      });
      return () => splits.forEach((split) => split.revert());
    },
    { scope: root, dependencies: [still], revertOnUpdate: true },
  );

  return (
    <div ref={root} className="relative">
      {geometry && (
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" width={geometry.width} height={geometry.height}>
          {trail(geometry).map((mark) => (
            <g key={`${mark.flower ? "f" : "s"}${mark.y}`} transform={`translate(${mark.x} ${mark.y})`}>
              {mark.flower ? (
                <g className="story-mark story-flower" data-y={mark.y} fill={PAGE} stroke={VIOLET} strokeWidth="2.2">
                  <ellipse cx="0" cy="-15" rx="7" ry="14" />
                  <ellipse cx="0" cy="-15" rx="7" ry="14" transform="rotate(60)" />
                  <ellipse cx="0" cy="-15" rx="7" ry="14" transform="rotate(120)" />
                  <ellipse cx="0" cy="-15" rx="7" ry="14" transform="rotate(180)" />
                  <ellipse cx="0" cy="-15" rx="7" ry="14" transform="rotate(240)" />
                  <ellipse cx="0" cy="-15" rx="7" ry="14" transform="rotate(300)" />
                  <circle r="4" fill={VIOLET} stroke="none" />
                </g>
              ) : (
                <g className="story-mark" data-y={mark.y}>
                  <ellipse rx={geometry.width >= WIDE ? 13 : 9} ry={geometry.width >= WIDE ? 5 : 3.6} transform={`rotate(${mark.turn})`} fill={STONE} />
                </g>
              )}
            </g>
          ))}
        </svg>
      )}
      <div className="relative">{children}</div>
    </div>
  );
}
