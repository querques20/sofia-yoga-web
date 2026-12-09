"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { escucharSouffle } from "@/lib/souffle";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { arriveAsDome } from "../programme/arrival";
import { SidePlants } from "./SidePlants";

export type Step = {
  key: string;
  /** the step's name, as the list and the frame's large title write it */
  name: ReactNode;
  /** the small line under the name in the frame, where the step has one: all three, or none */
  sub?: string;
  /** what a screen reader gets after the name in the list: the frame is for the eye */
  spoken: string;
  /** where the name leads, when the step has a page of its own */
  href?: string;
};

/** what the scene hands to whoever animates the frame's picture */
export type PictureScene = {
  timeline: gsap.core.Timeline;
  q: (selector: string) => Element[];
  /** the points of the timeline where the first step gives way to the second, and the second to the third */
  changes: [number, number];
  frame: Element;
};

type Props = {
  id: string;
  /** the title in two parts: the second is written by hand */
  title: [string, string];
  /** the paragraphs under the title */
  intro: ReactNode;
  stepsLabel: string;
  /** three of them: the scene's timeline is written for three */
  steps: Step[];
  /** the step's name is long and the card holds more text (the postnatal card): on a phone the name is smaller
      and leaves its right for the picture, which the caller places there */
  compact?: boolean;
  /** adds to the timeline what the frame's picture does at each change. Returns how to undo what it set */
  animatePicture: (scene: PictureScene) => () => void;
  /** what the frame holds under its titles: its texts, its picture and, if any, a closing line. A text that
      changes with the step is a `.marco-pila` with one child per step: the scene shows one at a time */
  children: ReactNode;
};

// the shared ways of the scene's changes
const LEAVES_UP = { yPercent: -115, stagger: 0.03, duration: 0.4, ease: "power2.in" };
const COMES_UP = { yPercent: 0, stagger: 0.03, duration: 0.45, ease: "power2.out" };
const GOES = { opacity: 0, y: -8, duration: 0.3, ease: "power2.in" };
const ARRIVES = { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" };
const FADES = { autoAlpha: 0, y: -8, duration: 0.3, ease: "power2.in" };
const SHOWS = { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" };
const CHANGES: [number, number] = [1, 2.3];

/**
 * A dark card that tells three steps as the page scrolls: it holds the screen (it is pinned), its list of
 * steps fills line by line, and the frame changes its title letter by letter, its texts and its picture. The
 * scroll picks the step and each change plays through on its own, so the card never rests between two steps. It is
 * the scene of «Ton corps, trimestre par trimestre» on the prenatal page (TrimesterScene), which brings the
 * texts and the picture, and of «Une intensité progressive» on the postnatal page (IntensityScene), whose
 * frame holds a picture and no texts. The card arrives as a dome that swells (programme/arrival.ts); if a
 * cover comes right before it (the class pages' look at a class, `[data-cover]`) the dome rises over it.
 *
 * On a computer the card fills the screen and the card itself is what gets pinned; on a
 * phone the scene needs the whole screen, so only the scene is pinned and the card scrolls behind it. With
 * reduced motion nothing is pinned and every step is listed (globals.css)
 */
export function ThreeSteps({ id, title, intro, stepsLabel, steps, compact = false, animatePicture, children }: Props) {
  const raiz = useRef<HTMLElement>(null);
  const quieto = useReducedMotion();

  useGSAP(
    () => {
      if (quieto) return;
      const mm = gsap.matchMedia();
      // undoing a pinned scene sends the page to the top: when the window crosses over (a tablet turned
      // around), the page goes back to where the reader was
      let lastScroll = 0;
      let crossedAt: number | null = null;
      const remember = () => {
        lastScroll = window.scrollY;
      };
      window.addEventListener("scroll", remember, { passive: true });
      // the setup runs again when the window crosses from phone to computer
      mm.add({ wide: "(min-width: 64rem)", narrow: "(max-width: 63.999rem)" }, (context) => {
        const wide = Boolean(context.conditions?.wide);
        const panel = raiz.current?.querySelector<HTMLElement>(".programme-panel");
        if (!panel) return;
        // the room this scene takes was kept by CSS until now (globals.css); from here the pin keeps it
        panel.dataset.held = "";
        // where the card rests on a computer: the 1.5rem of `lg:h-[calc(100svh-3rem)]` that go above it
        const restTop = () => (wide ? parseFloat(getComputedStyle(document.documentElement).fontSize) * 1.5 : 0);
        const q = gsap.utils.selector(raiz);
        const backTo = crossedAt;
        crossedAt = null;
        const titles = q(".marco-titulo");
        // split by words too, so that a name of several words breaks between them and never inside one
        const splits = q(".marco-nombre").map((name) => SplitText.create(name, { type: "words,chars", mask: "chars" }));
        const letters = splits.map((split) => split.chars);
        const subs = q(".marco-mois");
        const lines = q(".indice-linea");
        const items = q(".indice-item");
        // each text that changes with the step: its three versions, in order
        const stacks = (q(".marco-pila") as Element[]).map((stack) => Array.from(stack.children));
        const of = (step: number) => stacks.map((stack) => stack[step]);
        const closing = q(".marco-porque");
        const shapes = q(".forma-yang, .forma-yin");
        const [frame] = q(".marco");

        // it starts with the first step told and the other two waiting below
        gsap.set(titles, { visibility: "visible" });
        gsap.set([...letters[1], ...letters[2]], { yPercent: 115 });
        if (subs.length) gsap.set(subs.slice(1), { opacity: 0, y: 8 });
        gsap.set(lines, { scaleX: 0, transformOrigin: "left center" });
        gsap.set(items.slice(1), { opacity: 0.38 });
        if (stacks.length) gsap.set([...of(1), ...of(2)], { autoAlpha: 0, y: 8 });
        if (closing.length) gsap.set(closing, { opacity: 0, y: 8 });

        // told by time, not by the scroll: the scroll only says which step is on (the trigger set up below), and
        // the change to it plays through on its own
        const timeline = gsap.timeline({ paused: true, defaults: { ease: "none" } }).to(lines[0], { scaleX: 1, duration: 1 }, 0);
        // from each step to the next: the letters and the small line change, then the texts, a little later
        CHANGES.forEach((at, from) => {
          const to = from + 1;
          timeline.to(letters[from], LEAVES_UP, at).to(letters[to], COMES_UP, at + 0.2);
          if (subs.length) timeline.to(subs[from], GOES, at).to(subs[to], ARRIVES, at + 0.35);
          // a frame may hold no text that changes with the step: only its picture
          if (stacks.length) timeline.to(of(from), FADES, at + 0.05).to(of(to), { ...SHOWS, stagger: 0.08 }, at + 0.4);
          timeline
            .to(items[from], { opacity: 0.38, duration: 0.2 }, at)
            .to(items[to], { opacity: 1, duration: 0.2 }, at)
            .to(lines[to], { scaleX: 1, duration: 1 }, at + 0.25);
        });
        // at the end, what holds for the three
        if (closing.length) timeline.to(closing, { opacity: 1, y: 0, duration: 0.4 }, 3.5);
        // and a short hold before the card is let go
        timeline.to({}, { duration: 0.35 });

        const leavePicture = animatePicture({ timeline, q, changes: CHANGES, frame });

        // The card holds the screen for 2.8 screens and the scroll picks the step: once it crosses a change (a
        // little past where the change starts), the card plays it through to the next step and rests there whole.
        // Scrubbed, a reader who stopped halfway found two titles over each other and the next step lit before
        // its texts came (the audit, 2026-12-09). Each step rests where it is fully told: the first and the second
        // just before the next change, the third at the end, with what holds for the three
        const rests = [CHANGES[0], CHANGES[1], timeline.duration()];
        const takesOver = CHANGES.map((at) => (at + 0.3) / timeline.duration());
        let shown = -1;
        let playing: gsap.core.Tween | null = null;
        const show = (step: number) => {
          if (step === shown) return;
          shown = step;
          const to = step < 0 ? 0 : rests[step];
          playing?.kill();
          // about three quarters of a second for a step, half a second for the first line, never more than 1.1
          const duration = gsap.utils.clamp(0.45, 1.1, Math.abs(to - timeline.time()) * 0.55);
          playing = timeline.tweenTo(to, { duration, ease: "power1.inOut" });
        };
        ScrollTrigger.create({
          trigger: wide ? panel : q(".fijo")[0],
          start: () => `top ${restTop()}px`,
          end: () => "+=" + window.innerHeight * 2.8,
          pin: true,
          // measured before every scene below it, whatever the order they were set up in (this one is set up
          // again when the window crosses from phone to computer): they all count on the room it takes
          refreshPriority: 1,
          // pinning a little early hides the late pin of a touch scroll, but it moves what it pins to its place
          // in one frame: the card would jump the last stretch of its way up. Only the phone's scene
          anticipatePin: wide ? 0 : 1,
          onUpdate: ({ progress }) => show(progress <= 0 ? -1 : progress < takesOver[0] ? 0 : progress < takesOver[1] ? 1 : 2),
          onLeaveBack: () => show(-1),
        });

        // the card takes the screen as a dome that swells (programme/arrival.ts), over the cover if one comes
        // right before this section: the class pages' look at a class
        const cover = raiz.current?.previousElementSibling?.querySelector<HTMLElement>("[data-cover]") ?? null;
        const body = panel.querySelector<HTMLElement>(".programme-body");
        if (!body) return;
        const riders = q("[data-arrive]") as HTMLElement[];
        const leaveArrival = arriveAsDome(body, { box: panel, riders, restTop, cover, copy: null, lands: wide });

        // the small shapes beside the frame's labels breathe against each other, where the frame has them
        const breathe = shapes.map((shape) => gsap.quickSetter(shape, "scale"));
        if (shapes.length) gsap.set(shapes, { transformOrigin: "50% 50%" });
        const stopBreathing = shapes.length
          ? escucharSouffle((v) => {
              breathe.forEach((scale, i) => scale(i % 2 ? 1.08 - v * 0.14 : 0.88 + v * 0.18));
            }, frame)
          : () => {};

        if (backTo !== null) {
          ScrollTrigger.refresh();
          window.scrollTo({ top: backTo, behavior: "instant" });
        }

        return () => {
          crossedAt = lastScroll;
          stopBreathing();
          leaveArrival();
          leavePicture();
          splits.forEach((split) => split.revert());
        };
      });
      return () => {
        window.removeEventListener("scroll", remember);
        mm.revert();
      };
    },
    { scope: raiz, dependencies: [quieto, animatePicture], revertOnUpdate: true },
  );

  // On a computer the card is as tall as the screen, so what it holds is sized by the screen's height as well as
  // its width (the svh in each clamp): on a short laptop screen it all gets smaller and still fits the card
  const heading = (
    <>
      <h2 className="titre text-[clamp(2.4rem,5.4vw,4.4rem)] lg:text-[clamp(2rem,min(4.2vw,6.4svh),3.6rem)]">
        {title[0]} <span className="mano inline-block text-[1.1em] text-salvia">{title[1]}</span>
      </h2>
      <div className="mt-6 max-w-[30rem] space-y-3 text-[1.1rem] leading-relaxed text-pagina/85 lg:mx-auto lg:mt-[clamp(0.5rem,1.6svh,1rem)] lg:max-w-none lg:text-[clamp(0.95rem,2.1svh,1.12rem)] lg:text-balance">{intro}</div>
    </>
  );

  return (
    // A dark band with the page showing around it. On a computer it is a card that fills the screen less the
    // same 1.5rem on its four sides (owner, 2026-12-04: the menu hides on the way down, so it keeps no room). It
    // goes above the cover, where one waits behind it (`.preview-hold` in globals.css). The panel is the box that
    // gets pinned on a computer; its body is what is seen, and what the arrival moves and clips
    // (programme/arrival.ts). On a phone the scene is pinned inside the body (`position: fixed`), so there no
    // transform or filter may stay on the body
    <section ref={raiz} id={id} className="relative z-10 px-3 pb-3 lg:px-6 lg:pb-6">
      <div className="programme-panel lg:h-[calc(100svh-3rem)]">
        <div className="programme-body relative rounded-[2rem] bg-verde text-pagina lg:h-full lg:rounded-[2.75rem]">
          {/* on a computer, the garden's plants in the card's two lower corners, a little lighter than the card */}
          <div data-arrive aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] max-lg:hidden">
            <SidePlants dark className="absolute -bottom-3 left-[1.5%] w-[min(15vw,28svh,14rem)]" />
            <SidePlants dark className="absolute right-[1.5%] -bottom-3 w-[min(15vw,28svh,14rem)] -scale-x-100" />
          </div>

          <div data-arrive className="contenedor pt-[clamp(5rem,12vw,8rem)] lg:hidden">
            {heading}
          </div>

          {/* On a computer it reads down the middle (owner, 2026-12-04): the title, then the picture in its pale
              frame with a text at each side, then the three steps in a row. On a phone the steps come first and
              the frame holds the texts too */}
          <div className="fijo contenedor grid min-h-svh content-center gap-6 py-8 lg:relative lg:flex lg:h-full lg:min-h-0 lg:flex-col lg:items-center lg:justify-center lg:gap-[clamp(1rem,3.4svh,2.25rem)] lg:py-[clamp(1.25rem,3.5svh,2.5rem)]">
            <div data-arrive className="hidden text-center lg:block">
              {heading}
            </div>

            <div data-arrive className="min-w-0 lg:w-full">
              <div className={`marco relative -mx-2 grid ${compact ? "h-[min(72svh,38rem)]" : "h-[min(64svh,38rem)]"} grid-cols-[minmax(0,1fr)_auto] grid-rows-[auto_1fr_auto] gap-x-3 overflow-hidden rounded-[1.6rem] bg-arena p-5 text-verde lg:mx-0 lg:h-auto lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:grid-rows-[auto_auto] lg:items-center lg:gap-x-[clamp(1.5rem,3.5vw,3.5rem)] lg:overflow-visible lg:rounded-none lg:bg-transparent lg:p-0`}>
                {/* the pale frame behind the step's name and the picture, on a computer */}
                <div className="col-start-2 row-span-2 row-start-1 self-stretch rounded-[2rem] bg-arena max-lg:hidden" aria-hidden="true" />
                <div className={`marco-titulos titre col-span-2 ${compact ? "min-h-[5.5rem] content-center pr-[5.75rem] text-[clamp(1.55rem,6.6vw,2.2rem)] lg:min-h-0 lg:content-normal" : "text-[clamp(2.6rem,7.6vw,6rem)]"} lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:px-[clamp(1.75rem,3vw,3rem)] lg:pt-[clamp(1.25rem,3.4svh,2rem)] lg:text-center lg:text-[clamp(1.9rem,min(3.2vw,5.4svh),3rem)]`} aria-hidden="true">
                  {steps.map((step) => (
                    <div key={step.key} className="marco-titulo">
                      {/* a line tall enough for the accent of a capital: each letter is clipped to its line while it changes */}
                      <p className="marco-nombre leading-[1.22] text-balance">{step.name}</p>
                      {step.sub && (
                        <p className="marco-mois mt-2 font-sans text-[1rem] font-normal leading-snug tracking-normal normal-case opacity-80 lg:mt-1.5 lg:text-[1.05rem]">{step.sub}</p>
                      )}
                    </div>
                  ))}
                </div>
                {children}
              </div>
            </div>

            <div data-arrive className="max-lg:order-first lg:w-[min(46rem,100%)]">
              <ol className="grid grid-cols-3 gap-3 lg:gap-6" aria-label={stepsLabel}>
                {steps.map((step) => (
                  <li key={step.key} className="indice-item lg:text-center">
                    <span className="titre block text-[1.15rem] lg:text-[clamp(1.1rem,2.7svh,1.45rem)]">
                      {step.href ? (
                        <Link className="transition-colors hover:text-salvia" href={step.href}>
                          {step.name}
                        </Link>
                      ) : (
                        step.name
                      )}
                      <span className="sr-only">, {step.spoken}</span>
                    </span>
                    <span className="mt-2 block h-[3px] overflow-hidden rounded-full bg-pagina/20" aria-hidden="true">
                      <span className="indice-linea block h-full bg-pagina" />
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
