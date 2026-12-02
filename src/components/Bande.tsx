"use client";

import { Fragment, useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { watchOnScreen } from "@/lib/on-screen";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Fleur } from "./Fleur";

// solo lo que da hoy (confirmado el 30/9 y en su tarjeta)
export type TextosBande = { palabras: string[] };

function Tira({ palabras, oculta }: { palabras: string[]; oculta?: boolean }) {
  return (
    <div className="flex shrink-0 items-center gap-[3vw] pr-[3vw]" aria-hidden={oculta || undefined}>
      {palabras.map((palabra, i) => (
        <Fragment key={palabra}>
          {/* every word is filled and they alternate between the two greens. One in two used to be hollow, only
              its outline: the typeface's shapes overlap, so their inner lines showed, and the hollow word
              (post-partum) weighed less than the one before it */}
          <span className={`titre whitespace-nowrap text-[clamp(3rem,8vw,7.5rem)] ${i % 2 ? "text-verde-vivo" : ""}`}>{palabra}</span>
          <Fleur className="h-[clamp(1.6rem,3.4vw,3rem)] w-[clamp(1.6rem,3.4vw,3rem)] shrink-0 text-violeta" trazo={8} />
        </Fragment>
      ))}
    </div>
  );
}

/** la franja que se desliza sola: si bajás rápido se acelera, y si subís cambia de sentido */
export function Bande({ t }: { t: TextosBande }) {
  const raiz = useRef<HTMLDivElement>(null);
  const quieto = useReducedMotion();

  useGSAP(
    () => {
      if (quieto) return;
      const pista = raiz.current?.querySelector(".pista");
      if (!pista) return;
      const vuelta = gsap.to(pista, { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
      // it goes round only while it is on screen: the rest of the page does not pay for it
      let onScreen = false;
      const stopWatching = raiz.current
        ? watchOnScreen(raiz.current, (now) => {
            onScreen = now;
            vuelta.paused(!now);
          })
        : () => {};
      let sentido = 1;
      const vigia = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          if (!onScreen) return;
          sentido = self.direction;
          const empuje = 1 + Math.min(5, Math.abs(self.getVelocity()) / 500);
          gsap.to(vuelta, { timeScale: empuje * sentido, duration: 0.25, overwrite: true });
          // y vuelve despacio a su ritmo de siempre
          gsap.to(vuelta, { timeScale: sentido, duration: 1.4, delay: 0.25, ease: "power2.out" });
        },
      });
      return () => {
        stopWatching();
        vigia.kill();
      };
    },
    { scope: raiz, dependencies: [quieto], revertOnUpdate: true },
  );

  return (
    // no lines: it sits between two round-cornered bands, and a line would show in their corners
    <div ref={raiz} className="overflow-hidden py-[clamp(1.2rem,3vw,2.4rem)]" role="presentation">
      <div className="pista flex w-max">
        <Tira palabras={t.palabras} />
        <Tira palabras={t.palabras} oculta />
      </div>
    </div>
  );
}
