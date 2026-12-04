"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * How the stops it holds (`StoryStop`) arrive, once each, as the reader gets to them: the stop's sentence
 * (`story-say`) rises line by line, what follows it (`story-then`) comes close behind, what lights up
 * (`story-light`: the house's windows and door) does so on its own beside them, and what is planted beside it
 * (`story-plants`, `story-grow`: SidePlants) grows from its foot. With reduced motion everything is in its place.
 * It was the stone path with a flower per stop until the owner dropped the path (2026-12-04)
 */
export function StoryArrival({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();

  useGSAP(
    () => {
      const story = root.current;
      if (!story || still) return;
      const splits: SplitText[] = [];
      gsap.utils.toArray<HTMLElement>("[data-stop]", story).forEach((stop) => {
        const said = stop.querySelectorAll<HTMLElement>(".story-say");
        const then = stop.querySelectorAll<HTMLElement>(".story-then");
        const lit = stop.querySelectorAll<SVGElement>(".story-light");
        const plants = stop.querySelectorAll<SVGElement>(".story-plants");
        const grow = stop.querySelectorAll<SVGGElement>(".story-grow");
        // a stem that runs across is drawn from its start; the copy that this screen does not show has no length
        const draw = Array.from(stop.querySelectorAll<SVGPathElement>(".story-draw")).filter((path) => path.getClientRects().length);
        if (!said.length && !then.length && !grow.length) return;
        ScrollTrigger.create({
          trigger: stop,
          start: "top 66%",
          once: true,
          onEnter: () => {
            gsap.set([...said, ...then, ...lit, ...plants], { visibility: "visible" });
            const arrival = gsap.timeline({ defaults: { ease: "power3.out" } });
            said.forEach((sentence, i) => {
              const split = SplitText.create(sentence, { type: "lines", mask: "lines" });
              splits.push(split);
              arrival.from(split.lines, { yPercent: 108, duration: 1, stagger: 0.09 }, i * 0.15);
            });
            // what follows comes close behind and all of it within a second, however many boxes there are
            if (then.length) arrival.from(then, { opacity: 0, y: 14, duration: 0.6, stagger: { amount: Math.min(0.5, then.length * 0.08) }, clearProps: "transform" }, said.length ? 0.2 : 0);
            if (lit.length) arrival.from(lit, { opacity: 0, duration: 0.8, stagger: 0.18 }, 0.25);
            if (grow.length) {
              // from both sides towards the middle at the same time: the further in from its nearer side, the
              // later (owner, 2026-12-04: one after the other, the left half of a row grew whole before the
              // right one began). What stands on a stem that is drawn across follows the drawing instead
              const box = stop.getBoundingClientRect();
              const inward = (_: number, plant: Element) => {
                const place = plant.getBoundingClientRect();
                const x = place.left + place.width / 2;
                if (plant.closest("[data-grow-along]")) return ((x - box.left) / box.width) * 1.2;
                return (Math.max(0, Math.min(x - box.left, box.right - x)) / (box.width / 2)) * 0.7;
              };
              arrival.from(grow, { scale: 0, transformOrigin: "50% 100%", duration: 1.2, stagger: inward, ease: "back.out(1.3)" }, 0.1);
            }
            if (draw.length) arrival.from(draw, { drawSVG: 0, duration: 1.4, ease: "power2.inOut" }, 0.1);
            arrival.add(() => splits.forEach((split) => split.revert()));
          },
        });
      });
      return () => splits.forEach((split) => split.revert());
    },
    { scope: root, dependencies: [still], revertOnUpdate: true },
  );

  return <div ref={root}>{children}</div>;
}
