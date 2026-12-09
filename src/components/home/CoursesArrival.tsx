"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { arriveAsDome } from "../programme/arrival";

/**
 * The green card the Home's three practices sit on, coming in as the trimesters' card does on the prenatal page
 * (Facundo, 2026-12-09). The hero waits in place (`.hero-stage`, globals.css) while the card rises over it as a
 * narrow dome that swells into the card and squares its top (programme/arrival.ts): the hero's text clears out
 * just ahead of the dome and the hero fades as the card takes the screen, and what the card holds
 * (`[data-arrive]`) shows and settles as it squares. It goes as that card goes: a card with the page showing
 * around it and the garden's dark plants at its foot, carried off by the scroll. Nothing pins it: it only passes
 * by. With reduced motion it is simply there
 */
export function CoursesArrival({ id, children }: { id: string; children: ReactNode }) {
  const raiz = useRef<HTMLElement>(null);
  const quieto = useReducedMotion();

  useGSAP(
    () => {
      if (quieto) return;
      const mm = gsap.matchMedia();
      // set up again when the window crosses from phone to computer: on a computer the card rests a little below
      // the top of the screen, with the page showing above it, as the trimesters' card does
      mm.add({ wide: "(min-width: 64rem)", narrow: "(max-width: 63.999rem)" }, (context) => {
        const wide = Boolean(context.conditions?.wide);
        const box = raiz.current?.querySelector<HTMLElement>("[data-panel]");
        const card = raiz.current?.querySelector<HTMLElement>("[data-card]");
        if (!raiz.current || !box || !card) return;
        const restTop = () => (wide ? parseFloat(getComputedStyle(document.documentElement).fontSize) * 1.5 : 0);
        // the hero is the cover: it comes right before this section, in its stage
        const cover = raiz.current.previousElementSibling?.querySelector<HTMLElement>("[data-hero]") ?? null;
        const copy = cover?.querySelector<HTMLElement>("[data-hero-copy]") ?? null;
        const riders = gsap.utils.toArray<HTMLElement>("[data-arrive]", raiz.current);
        return arriveAsDome(card, { box, riders, restTop, cover, copy, lands: false });
      });
      return () => mm.revert();
    },
    { scope: raiz, dependencies: [quieto], revertOnUpdate: true },
  );

  return (
    // above the hero, which waits behind it on a computer
    <section ref={raiz} id={id} className="relative z-10 px-3 pb-3 lg:px-6 lg:pb-6">
      <div data-panel>
        <div data-card className="relative rounded-[2rem] bg-verde text-pagina lg:rounded-[2.75rem]">
          {children}
        </div>
      </div>
    </section>
  );
}
