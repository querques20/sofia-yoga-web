"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { lenisActual } from "@/lib/lenis";
import { useReducedMotion } from "@/lib/useReducedMotion";

// the air above and under the rail, and the flower's size, in px
const EDGE = 18;
const FLOWER = 30;

/**
 * The site's own scroll bar, for whoever has a mouse (owner, 2026-12-04): a thin stem down the right edge and
 * Sofia's flower on it, which goes down as the page does and turns as it goes. It can be dragged, and a click on
 * the stem takes the page there. The browser's bar is hidden where this one shows (globals.css), and with it the
 * strip the browser kept reserved, which showed as a gap beside the scenes that fill the width. The flower keeps
 * its size, so a page that grows after it loads no longer changes the bar's length. Touch screens keep their own.
 * Decoration for assistive tech: the keyboard and the wheel scroll as always
 */
export function ScrollFlower() {
  const rail = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();

  useGSAP(
    () => {
      const bar = rail.current;
      if (!bar || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      const [flower] = gsap.utils.toArray<HTMLElement>(".scroll-flower", bar);
      const [bloom] = gsap.utils.toArray<SVGGElement>(".scroll-bloom", bar);
      const down = gsap.quickSetter(flower, "y", "px");
      const turn = gsap.quickSetter(bloom, "rotation", "deg");
      gsap.set(bloom, { transformOrigin: "50% 50%" });

      const reach = () => document.documentElement.scrollHeight - window.innerHeight;
      const travel = () => window.innerHeight - EDGE * 2 - FLOWER;
      let frame = 0;
      const place = () => {
        frame = 0;
        const all = reach();
        // a page that fits the screen has nothing to scroll: no bar
        bar.style.visibility = all > 4 ? "visible" : "hidden";
        const done = all > 4 ? Math.min(1, Math.max(0, window.scrollY / all)) : 0;
        down(done * travel());
        if (!still) turn(done * 540);
      };
      const ask = () => {
        frame ||= requestAnimationFrame(place);
      };
      place();
      window.addEventListener("scroll", ask, { passive: true });
      window.addEventListener("resize", ask);
      // the page's height changes when a scene registers or an answer opens
      const watcher = new ResizeObserver(ask);
      watcher.observe(document.body);

      // dragging the flower, or pressing anywhere on the stem, takes the page there
      let held = false;
      const go = (event: PointerEvent, smooth: boolean) => {
        const done = Math.min(1, Math.max(0, (event.clientY - EDGE - FLOWER / 2) / travel()));
        const to = done * reach();
        const lenis = lenisActual();
        if (lenis) lenis.scrollTo(to, { immediate: !smooth, force: true });
        else window.scrollTo({ top: to });
      };
      const press = (event: PointerEvent) => {
        held = true;
        bar.setPointerCapture(event.pointerId);
        bar.classList.add("is-held");
        go(event, !(event.target as Element).closest(".scroll-flower"));
        event.preventDefault();
      };
      const drag = (event: PointerEvent) => {
        if (held) go(event, false);
      };
      const release = () => {
        held = false;
        bar.classList.remove("is-held");
      };
      bar.addEventListener("pointerdown", press);
      bar.addEventListener("pointermove", drag);
      bar.addEventListener("pointerup", release);
      bar.addEventListener("pointercancel", release);

      return () => {
        cancelAnimationFrame(frame);
        watcher.disconnect();
        window.removeEventListener("scroll", ask);
        window.removeEventListener("resize", ask);
        bar.removeEventListener("pointerdown", press);
        bar.removeEventListener("pointermove", drag);
        bar.removeEventListener("pointerup", release);
        bar.removeEventListener("pointercancel", release);
      };
    },
    { scope: rail, dependencies: [still] },
  );

  return (
    <div ref={rail} aria-hidden="true" className="scroll-rail fixed inset-y-0 right-0 z-[55] w-7 cursor-pointer touch-none select-none">
      <span className="absolute inset-y-[18px] left-1/2 w-px -translate-x-1/2 bg-verde/25" />
      <span className="scroll-flower absolute top-[18px] left-1/2 -ml-[15px] block h-[30px] w-[30px] cursor-grab">
        <svg viewBox="-20 -20 40 40" className="h-full w-full overflow-visible">
          <g className="scroll-bloom" fill="#F5EFE9" stroke="#7A6193" strokeWidth="1.8">
            <ellipse cx="0" cy="-9.5" rx="4.6" ry="9" />
            <ellipse cx="0" cy="-9.5" rx="4.6" ry="9" transform="rotate(60)" />
            <ellipse cx="0" cy="-9.5" rx="4.6" ry="9" transform="rotate(120)" />
            <ellipse cx="0" cy="-9.5" rx="4.6" ry="9" transform="rotate(180)" />
            <ellipse cx="0" cy="-9.5" rx="4.6" ry="9" transform="rotate(240)" />
            <ellipse cx="0" cy="-9.5" rx="4.6" ry="9" transform="rotate(300)" />
            <circle r="3" fill="#7A6193" stroke="none" />
          </g>
        </svg>
      </span>
    </div>
  );
}
