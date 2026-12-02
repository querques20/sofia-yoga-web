"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { escucharSouffle } from "@/lib/souffle";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { arriveAsDome } from "../programme/arrival";
import { leaveAsDome } from "../programme/departure";

export type Step = {
  key: string;
  /** the step's name, as the list and the frame's large title write it */
  name: ReactNode;
  /** the small line under the name in the frame */
  sub: string;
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
  /** the card gives the screen back as a dome when its scene is told (programme/departure.ts). Only where the
      next section waits under it, as on the Home: anywhere else it would rise over an empty page */
  leaves: boolean;
  /** the frame holds little: on a phone it is as tall as what it holds, so no empty band stays in it */
  short?: boolean;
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
 * A dark card that tells three steps as the page scrolls: it holds the screen (it is pinned), its list on the
 * left fills line by line, and the frame on the right changes its title letter by letter, its texts and its
 * picture. It is the scene of «Ton corps, trimestre par trimestre» on the prenatal page (TrimesterScene) and of
 * the three practices on the Home (PracticesScene): this is what they share, and each brings its texts and its
 * picture. The card arrives as a dome that swells (programme/arrival.ts); if a cover comes right before it (the
 * Home's hero, `[data-hero]`) the dome rises over it.
 *
 * On a computer the card stays inside the screen, under the menu, and the card itself is what gets pinned; on a
 * phone the scene needs the whole screen, so only the scene is pinned and the card scrolls behind it. With
 * reduced motion nothing is pinned and every step is listed (globals.css)
 */
export function ThreeSteps({ id, title, intro, stepsLabel, steps, leaves, short = false, animatePicture, children }: Props) {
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
        // where the card rests on a computer: the 6rem of `lg:h-[calc(100svh-7.5rem)]` that go above it
        const restTop = () => (wide ? parseFloat(getComputedStyle(document.documentElement).fontSize) * 6 : 0);
        const q = gsap.utils.selector(raiz);
        const backTo = crossedAt;
        crossedAt = null;
        const titles = q(".marco-titulo");
        const splits = q(".marco-nombre").map((name) => SplitText.create(name, { type: "chars", mask: "chars" }));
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
        gsap.set(subs.slice(1), { opacity: 0, y: 8 });
        gsap.set(lines, { scaleX: 0, transformOrigin: "left center" });
        gsap.set(items.slice(1), { opacity: 0.38 });
        gsap.set([...of(1), ...of(2)], { autoAlpha: 0, y: 8 });
        if (closing.length) gsap.set(closing, { opacity: 0, y: 8 });

        const timeline = gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: wide ? panel : q(".fijo")[0],
              start: () => `top ${restTop()}px`,
              end: () => "+=" + window.innerHeight * 2.8,
              pin: true,
              // measured before every scene below it, whatever the order they were set up in (this one is set
              // up again when the window crosses from phone to computer): they all count on the room it takes
              refreshPriority: 1,
              scrub: 0.7,
              invalidateOnRefresh: true,
              // pinning a little early hides the late pin of a touch scroll, but it moves what it pins to its
              // place in one frame: the card would jump the last stretch of its way up. Only the phone's scene
              anticipatePin: wide ? 0 : 1,
            },
          })
          .to(lines[0], { scaleX: 1, duration: 1 }, 0);
        // from each step to the next: the letters and the small line change, then the texts, a little later
        CHANGES.forEach((at, from) => {
          const to = from + 1;
          timeline
            .to(letters[from], LEAVES_UP, at)
            .to(subs[from], GOES, at)
            .to(letters[to], COMES_UP, at + 0.2)
            .to(subs[to], ARRIVES, at + 0.35)
            .to(of(from), FADES, at + 0.05)
            .to(of(to), { ...SHOWS, stagger: 0.08 }, at + 0.4)
            .to(items[from], { opacity: 0.38, duration: 0.2 }, at)
            .to(items[to], { opacity: 1, duration: 0.2 }, at)
            .to(lines[to], { scaleX: 1, duration: 1 }, at + 0.25);
        });
        // at the end, what holds for the three
        if (closing.length) timeline.to(closing, { opacity: 1, y: 0, duration: 0.4 }, 3.5);
        // and a short hold before the card is let go
        timeline.to({}, { duration: 0.35 });

        const leavePicture = animatePicture({ timeline, q, changes: CHANGES, frame });

        // the card takes the screen as a dome that swells (programme/arrival.ts), over the cover if one comes
        // right before this section
        const cover = raiz.current?.previousElementSibling?.querySelector<HTMLElement>("[data-hero]") ?? null;
        const body = panel.querySelector<HTMLElement>(".programme-body");
        if (!body) return;
        const copy = cover?.querySelector<HTMLElement>("[data-hero-copy]") ?? null;
        const riders = q("[data-arrive]") as HTMLElement[];
        const leaveArrival = arriveAsDome(body, { box: panel, riders, restTop, cover, copy, lands: wide });
        // and gives it back the same way, once its scene is told: the next scene waits under it (departure.ts)
        const leaveDeparture = leaves && raiz.current ? leaveAsDome(body, { box: raiz.current, riders, takesOff: wide }) : () => {};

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
          leaveDeparture();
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
    { scope: raiz, dependencies: [quieto, leaves, animatePicture], revertOnUpdate: true },
  );

  // On a computer the card is as tall as the screen, so what it holds is sized by the screen's height as well as
  // its width (the svh in each clamp): on a short laptop screen it all gets smaller and still fits the card
  const heading = (
    <>
      <h2 className="titre text-[clamp(2.4rem,5.4vw,4.4rem)] lg:text-[clamp(2.2rem,min(5.4vw,7.6svh),4.4rem)]">
        {title[0]} <span className="mano inline-block text-[1.1em] text-salvia">{title[1]}</span>
      </h2>
      <div className="mt-6 max-w-[30rem] space-y-3 text-[1.1rem] leading-relaxed text-pagina/85 lg:mt-[clamp(0.9rem,2.6svh,1.5rem)] lg:text-[clamp(0.98rem,2.1svh,1.1rem)]">{intro}</div>
    </>
  );

  return (
    // A dark band with the page showing around it. On a computer it is a card as tall as the screen less the
    // menu above and some air below (6rem + 1.5rem). It goes above the cover, where one waits behind it
    // (`.hero-stage` in globals.css). The panel is the box that gets pinned on a computer; its body is what is
    // seen, and what the arrival moves and clips (programme/arrival.ts). On a phone the scene is pinned inside
    // the body (`position: fixed`), so there no transform or filter may stay on the body
    <section ref={raiz} id={id} className="relative z-10 px-3 pb-3 lg:px-6 lg:pb-6">
      <div className="programme-panel lg:h-[calc(100svh-7.5rem)]">
        <div className="programme-body rounded-[2rem] bg-verde text-pagina lg:h-full lg:rounded-[2.75rem]">
          <div data-arrive className="contenedor pt-[clamp(5rem,12vw,8rem)] lg:hidden">
            {heading}
          </div>

          <div className="fijo contenedor grid min-h-svh content-center gap-6 py-8 lg:h-full lg:min-h-0 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-0">
            <div data-arrive className="lg:col-span-5">
              <div className="hidden lg:block">{heading}</div>
              <ol className="grid grid-cols-3 gap-3 lg:mt-[clamp(1.25rem,4.5svh,3rem)] lg:grid-cols-1 lg:gap-[clamp(0.6rem,2svh,1.25rem)]" aria-label={stepsLabel}>
                {steps.map((step) => (
                  <li key={step.key} className="indice-item">
                    <span className="titre block text-[1.15rem] lg:text-[clamp(1.25rem,3.2svh,1.7rem)]">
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

            <div data-arrive className="min-w-0 lg:col-span-7">
              <div className={`marco relative -mx-2 grid ${short ? "lg:h-[min(64svh,38rem)]" : "h-[min(64svh,38rem)]"} grid-cols-[minmax(0,1fr)_auto] grid-rows-[auto_1fr_auto] gap-x-3 overflow-hidden rounded-[1.6rem] bg-arena p-5 text-verde lg:mx-0 lg:h-[min(calc(100svh-7.5rem-clamp(3rem,17.3svh,9.5rem)),40rem)] lg:gap-x-4 lg:rounded-[2rem] lg:p-[clamp(1.5rem,4svh,2.5rem)]`}>
                <div className="marco-titulos titre col-span-2 text-[clamp(2.6rem,7.6vw,6rem)] lg:text-[clamp(2.6rem,min(7.6vw,9svh),6rem)]" aria-hidden="true">
                  {steps.map((step) => (
                    <div key={step.key} className="marco-titulo">
                      <p className="marco-nombre">{step.name}</p>
                      <p className="marco-mois mt-2 font-sans text-[1rem] font-normal leading-snug tracking-normal normal-case opacity-80 lg:mt-3 lg:text-[1.1rem]">
                        {step.sub}
                      </p>
                    </div>
                  ))}
                </div>
                {children}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
