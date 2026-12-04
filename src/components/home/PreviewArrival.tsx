"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * How the look at a class comes in: with the scroll, from the first of it that shows. The frame (`[data-frame]`)
 * opens from four fifths of its size to the whole of it, held by its top edge so that it is on screen as soon as
 * the section is; the photo inside settles from a little closer; the title and the button (`[data-rise]`) come up
 * as the frame lands. It follows the scroll instead of playing once (owner, 2026-12-04: played once at 72 % of the
 * screen, the frame left a quarter of the screen empty and then faded in whole, which felt slow and cheap).
 * With reduced motion nothing moves and it is simply there
 */
export function PreviewArrival({ children, className }: { children: ReactNode; className?: string }) {
  const raiz = useRef<HTMLDivElement>(null);
  const quieto = useReducedMotion();

  useGSAP(
    () => {
      const root = raiz.current;
      if (quieto || !root) return;
      const q = gsap.utils.selector(root);
      const section = root.closest("section");
      // where the section waits in place (a computer) its own box stops moving with the page, so the scroll is
      // read on the box it is the first of, and the frame lands as the section reaches the top of the screen
      const parent = section?.parentElement ?? null;
      const stage = parent && parent.firstElementChild === section ? parent : null;
      const waits = () => section !== null && getComputedStyle(section).position === "sticky";
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: stage ?? root, start: "top bottom", end: () => (waits() ? "top top" : "top 30%"), scrub: 0.6, invalidateOnRefresh: true },
        })
        .fromTo(q("[data-frame]"), { scale: () => (waits() ? 0.8 : 0.9), transformOrigin: "50% 0%" }, { scale: 1, duration: 1, ease: "power1.out" }, 0)
        .fromTo(q("[data-frame] img"), { scale: 1.18 }, { scale: 1, duration: 1 }, 0)
        .fromTo(q("[data-rise]"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.2 }, 0.8);
    },
    { scope: raiz, dependencies: [quieto], revertOnUpdate: true },
  );

  return (
    <div ref={raiz} className={className}>
      {children}
    </div>
  );
}
