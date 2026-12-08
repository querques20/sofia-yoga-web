"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/useReducedMotion";

// how far down the screen the scene's top is when it comes in
const ENTER_AT = "top 72%";
// how far below its place a line of the scene waits (px)
const RISE = 28;

/**
 * How «Par où commencer ?» comes in: its title and rows (`[data-rise]`) rise one after the other, from the title
 * down, and each row's line (`[data-trait]`) draws from the left. It is an animation with its own time, not the
 * scroll's: the scroll only says when, once, as the page brings the scene up. With reduced motion nothing moves
 * and it is simply there
 */
export function WhereToStartScene({ children }: { children: ReactNode }) {
  const raiz = useRef<HTMLDivElement>(null);
  const quieto = useReducedMotion();

  useGSAP(
    () => {
      if (quieto) return;
      const box = raiz.current;
      const stage = box?.querySelector<HTMLElement>("[data-stage]");
      if (!box || !stage) return;
      const q = gsap.utils.selector(box);
      let shown = false;

      // it starts out of sight
      const entrance = gsap
        .timeline({ paused: true })
        .fromTo(q("[data-rise]"), { opacity: 0, y: RISE }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.07, ease: "power3.out" }, 0)
        .fromTo(q("[data-trait]"), { scaleX: 0, transformOrigin: "0 50%" }, { scaleX: 1, duration: 0.8, stagger: 0.07, ease: "power2.inOut" }, 0.07);

      // `atOnce`: no animation, as when the page is opened or measured again already past it
      const show = (atOnce: boolean) => {
        if (shown && !atOnce) return;
        shown = true;
        if (atOnce) entrance.progress(1).pause();
        else entrance.play();
      };
      const trigger = ScrollTrigger.create({
        trigger: stage,
        start: ENTER_AT,
        onRefresh: (self) => {
          if (self.progress > 0) show(true);
        },
        onEnter: () => show(false),
      });

      return () => {
        trigger.kill();
      };
    },
    { scope: raiz, dependencies: [quieto], revertOnUpdate: true },
  );

  return <div ref={raiz}>{children}</div>;
}
