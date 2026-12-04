"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { SidePlants } from "./SidePlants";
import { Line, Pegs } from "./WashingLine";

type Item = { key: string; mark: ReactNode; lead: ReactNode; detail: ReactNode };
/** one question of the stop: its title, its one sentence and its three boxes. `ordered`: the boxes are steps in
 *  an order, so their names are said large and an arrow goes from each to the next */
export type Face = { title: string; say: string; items: Item[]; ordered?: boolean };

type Props = {
  id: string;
  faces: [Face, Face];
  /** what stays under the boxes whichever question is up: the button */
  children?: ReactNode;
};

/** how far through the wait the second question comes: early, so it has two thirds of the wait. A reader who
 *  scrolls briskly must still get to read it (owner, 2026-12-04: «si lo hacés rápido te pasás y no te das cuenta») */
const SWAP_AT = 0.33;
const BOX = "relative rounded-[1.75rem] bg-salvia-clara px-7";
const TITLE = "titre text-[clamp(2.3rem,4.8vw,3.8rem)]";
const SAY = "mx-auto max-w-[30rem] text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.25] text-balance";

function Inside({ item, ordered, arrow }: { item: Item; ordered: boolean; arrow: boolean }) {
  return (
    <>
      {item.mark}
      <p className={ordered ? "titre mt-5 max-w-[19rem] text-[1.7rem]" : "mt-5 max-w-[19rem] text-[1.25rem] leading-snug font-medium"}>{item.lead}</p>
      <p className="mt-2 max-w-[19rem] text-[1rem] leading-relaxed opacity-75">{item.detail}</p>
      {/* the way to the next step, drawn across the gap between two boxes */}
      {arrow && (
        <svg viewBox="0 0 48 24" className="absolute top-1/2 -right-9 z-10 h-6 w-12 -translate-y-1/2 text-violeta max-lg:hidden" aria-hidden="true">
          <path d="M2 12 C 16 9 30 15 44 12 M36 5 L 45 12 L 36 19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </>
  );
}

/**
 * A stop of the story that asks two questions in the same place (owner, 2026-12-04, for the postnatal page: «Is
 * it for me?» then «When to resume?»). On a computer it waits in the middle of the screen while the reader
 * scrolls, and a third of the way the title, the sentence and what the three boxes hold change to the
 * second question; the boxes, which hang from a washing line and swing once, the plants and the button stay. Scrolling back brings the first one again. On a
 * phone, with reduced motion or without script the two questions follow each other down the page
 * (`story-swap-sequential`; the styles that choose are in globals.css). It is a stop of `StoryArrival`
 */
export function StorySwap({ id, faces, children }: Props) {
  const root = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const [first, second] = faces;

  useGSAP(
    () => {
      const stop = root.current;
      if (!stop || still) return;
      const media = gsap.matchMedia();
      media.add("(min-width: 64rem)", () => {
        const q = gsap.utils.selector(stop.querySelector(".story-swap-paired"));
        const swap = gsap
          .timeline({ paused: true })
          .to(q('[data-face="0"]'), { opacity: 0, y: -14, duration: 0.2, ease: "power2.in", stagger: 0.03 })
          .fromTo(q('[data-face="1"]'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", stagger: 0.04 }, 0.14)
          // the boxes swing once on their line as what they hold changes
          .to(q("li"), { keyframes: { rotation: [0, 2, -1.2, 0.5, 0], ease: "sine.inOut" }, duration: 0.9, transformOrigin: "50% 0%", stagger: 0.05 }, 0)
          .to(q('[data-dot="0"]'), { opacity: 0.3, duration: 0.3 }, 0)
          .to(q('[data-dot="1"]'), { opacity: 1, duration: 0.3 }, 0);
        let onSecond = false;
        ScrollTrigger.create({
          trigger: stop,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            const now = self.progress > SWAP_AT;
            if (now === onSecond) return;
            onSecond = now;
            if (now) swap.play();
            else swap.reverse();
          },
        });
      });
      return () => media.revert();
    },
    { scope: root, dependencies: [still], revertOnUpdate: true },
  );

  return (
    <section ref={root} id={id} data-stop className="story-swap scroll-mt-24">
      <div className="story-swap-pin pt-[clamp(1rem,4vw,3rem)] pb-[clamp(5rem,12vw,9rem)]">
        <div className="mx-auto flex w-full max-w-[74rem] flex-col items-center px-6 text-center">
          {/* one after the other: a phone, reduced motion, no script */}
          <div className="story-swap-sequential w-full">
            {faces.map((face, f) => (
              <div key={face.title} className={f ? "mt-[clamp(4rem,12vw,6rem)]" : ""}>
                <h2 className={TITLE}>{face.title}</h2>
                <p className={`${f ? "story-then" : "story-say"} entra mt-5 ${SAY}`}>{face.say}</p>
                <div className="story-then entra relative mt-12">
                  <Line className="inset-x-0 -top-4 w-full max-lg:hidden" />
                  <ul className="relative grid w-full gap-9 lg:grid-cols-3 lg:gap-6">
                  {face.items.map((item, i) => (
                    <li key={item.key} className={`${BOX} flex flex-col items-center py-10`}>
                      {/* stacked, each box hangs from a line of its own */}
                      <Line className="-inset-x-3 -top-4 w-[calc(100%+1.5rem)] lg:hidden" />
                      <Pegs />
                      <Inside item={item} ordered={Boolean(face.ordered)} arrow={Boolean(face.ordered) && i < face.items.length - 1} />
                    </li>
                  ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* in the same boxes: a computer. The spacing follows the screen's height so the stop fits in it */}
          <div className="story-swap-paired w-full [--gap:clamp(2rem,6svh,4rem)]">
            <div className="relative w-full">
              <h2 className={`${TITLE} grid`}>
                <span data-face="0" className="col-start-1 row-start-1">
                  {first.title}
                </span>{" "}
                <span data-face="1" className="col-start-1 row-start-1">
                  {second.title}
                </span>
              </h2>
              <div className="mt-5 grid">
                <p data-face="0" className={`story-say entra col-start-1 row-start-1 ${SAY}`}>
                  {first.say}
                </p>
                <p data-face="1" className={`col-start-1 row-start-1 ${SAY}`}>
                  {second.say}
                </p>
              </div>
              <SidePlants className="story-plants entra absolute -bottom-[calc(var(--gap)+0.6rem)] left-0 w-[clamp(9rem,17vw,15rem)]" />
              <SidePlants className="story-plants entra absolute right-0 -bottom-[calc(var(--gap)+0.6rem)] w-[clamp(9rem,17vw,15rem)] -scale-x-100" />
            </div>
            <div className="relative mt-(--gap)">
            <Line tied />
            {/* the boxes hang from the line: they arrive once it has been pulled across (StoryArrival) */}
            <ul data-hung className="story-then entra relative grid w-full grid-cols-3 gap-6">
              {/* from the top, not centred: a text that takes a line more must not move its box's drawing and name */}
              {first.items.map((item, i) => (
                <li key={item.key} className={`${BOX} grid py-[clamp(1.75rem,5.5svh,3.5rem)]`}>
                  <Pegs />
                  <div data-face="0" className="col-start-1 row-start-1 flex flex-col items-center">
                    <Inside item={item} ordered={Boolean(first.ordered)} arrow={false} />
                  </div>
                  <div data-face="1" className="col-start-1 row-start-1 flex flex-col items-center">
                    <Inside item={second.items[i]} ordered={Boolean(second.ordered)} arrow={Boolean(second.ordered) && i < second.items.length - 1} />
                  </div>
                </li>
              ))}
            </ul>
            </div>
            {/* two questions live here, and which one is up */}
            <div className="story-then entra mt-5 flex justify-center gap-2" aria-hidden="true">
              <span data-dot="0" className="h-2 w-2 rounded-full bg-violeta" />
              <span data-dot="1" className="h-2 w-2 rounded-full bg-violeta opacity-30" />
            </div>
          </div>

          {children}
        </div>
      </div>
    </section>
  );
}
