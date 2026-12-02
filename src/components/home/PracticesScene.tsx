"use client";

import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { rutaEn } from "@/lib/idiomas";
import { escucharSouffle } from "@/lib/souffle";
import { useRuta } from "@/lib/useRuta";
import { Embarazada } from "../ilustraciones/Embarazada";
import { Guerrier } from "../ilustraciones/Guerrier";
import { Posparto } from "../ilustraciones/Posparto";
import { ThreeSteps, type PictureScene } from "../scene/ThreeSteps";

export type TextosPractices = {
  /** the title in two parts: the second is written by hand */
  titulo: [string, string];
  intro: string;
  practicasAria: string;
  /** prenatal, post-partum and dynamic yoga, in that order: the drawings and the pages follow it */
  practicas: { nombre: string; para: string; texto: string; ver: string }[];
};

// each practice's page and its drawing, in the order of the texts
const PRACTICES = [
  { key: "prenatal", ruta: "/yoga-prenatal-geneve", viewBox: "0 0 400 520", Drawing: Embarazada },
  { key: "postnatal", ruta: "/yoga-post-partum-geneve", viewBox: "0 0 400 520", Drawing: Posparto },
  { key: "dynamic", ruta: "/cours-de-yoga-geneve", viewBox: "0 0 560 420", Drawing: Guerrier },
] as const;

// one drawing gives way to the next with the frame's title, and the three breathe with the site
function animateDrawings({ timeline, q, changes, frame }: PictureScene) {
  const drawings = q(".practica-dibujo");
  const [box] = q(".practica-dibujos");
  gsap.set(drawings.slice(1), { autoAlpha: 0, y: 14 });
  changes.forEach((at, from) => {
    timeline.to(drawings[from], { autoAlpha: 0, y: -14, duration: 0.35, ease: "power2.in" }, at).to(drawings[from + 1], { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" }, at + 0.3);
  });
  gsap.set(box, { transformOrigin: "50% 100%" });
  const scale = gsap.quickSetter(box, "scale");
  return escucharSouffle((v) => scale(0.985 + v * 0.03), frame);
}

/**
 * The Home's second scene: her three practices, one after the other, each with its drawing and the way to its
 * page. It took the place of the trimester scene, which made the site look like a prenatal-only one (Sofia,
 * 2026-12-01): that scene is on the prenatal page now. Each practice's line is its own page's opening
 * sentence; the title, the intro and the small lines are ours and provisional
 */
export function PracticesScene({ t }: { t: TextosPractices }) {
  const { idioma } = useRuta();
  const practices = t.practicas.map((textos, i) => ({ ...textos, ...PRACTICES[i], href: rutaEn(idioma, PRACTICES[i].ruta) }));
  return (
    <ThreeSteps
      id="pratiques"
      title={t.titulo}
      intro={<p>{t.intro}</p>}
      stepsLabel={t.practicasAria}
      steps={practices.map((p) => ({ key: p.key, name: p.nombre, sub: p.para, spoken: `${p.para.toLowerCase()}. ${p.texto}`, href: p.href }))}
      leaves
      short
      animatePicture={animateDrawings}
    >
      {/* hidden from a screen reader, as the frame's titles are: the list beside the frame says it all and
          holds the links */}
      <div className="flex flex-col justify-start pt-3 pb-2 lg:justify-end lg:pt-0" aria-hidden="true">
        <div className="marco-pila text-[1rem] leading-snug lg:text-[clamp(0.92rem,min(2.5svh,1.45vw),1.3rem)]">
          {practices.map((p) => (
            <p key={p.key}>
              <span className="marco-cual">{p.nombre}</span>
              {p.texto}
            </p>
          ))}
        </div>
      </div>
      <div className="practica-dibujos min-h-0 w-[min(38vw,12.5rem)] lg:w-[min(24vw,21rem)]" aria-hidden="true">
        {practices.map((p) => (
          <svg key={p.key} viewBox={p.viewBox} preserveAspectRatio="xMidYMax meet" className="practica-dibujo h-full w-full overflow-visible">
            <p.Drawing />
          </svg>
        ))}
      </div>
      {/* the same links as the list's, for the pointer: out of the tab order, which the list already serves */}
      <div className="marco-pila col-span-2 border-t border-verde/20 pt-2.5 text-[0.95rem] lg:pt-[clamp(0.6rem,1.8svh,1rem)] lg:text-[1.05rem]" aria-hidden="true">
        {practices.map((p) => (
          <p key={p.key}>
            <Link className="enlace font-bold" href={p.href} tabIndex={-1}>
              {p.ver}
            </Link>
          </p>
        ))}
      </div>
    </ThreeSteps>
  );
}
