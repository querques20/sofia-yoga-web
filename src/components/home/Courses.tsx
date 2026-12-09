import Link from "next/link";
import type { ReactNode } from "react";
import { idiomaActual } from "@/lib/idioma-actual";
import { rutaEn } from "@/lib/idiomas";
import { Embarazada } from "../ilustraciones/Embarazada";
import { Guerrier } from "../ilustraciones/Guerrier";
import { Posparto } from "../ilustraciones/Posparto";
import { IlustracionQueRespira } from "../pagina/IlustracionQueRespira";
import { Bloom } from "../scene/Bloom";
import { SidePlants } from "../scene/SidePlants";
import { CoursesArrival } from "./CoursesArrival";
import { PILL_ON_DARK } from "./pill";
import { Trait } from "./Trait";

export type ClavePractica = "prenatal" | "postPartum" | "dynamique";

export type TextosCourses = {
  /** the title in two parts: the second is written by hand */
  titulo: [string, string];
  intro: string;
  /** how the list of practices is named for a screen reader */
  aria: string;
  /** each practice: when it is for (a small line), its name, one sentence, the link's words and what its drawing
      shows */
  items: Record<ClavePractica, { para: string; nombre: string; texto: string; ver: string; dibujo: string }>;
};

// each practice: its page, its drawing with the drawing's own frame of reference, and where Sofia's flower stands
// on the frame. The drawings are the class pages' own (ilustraciones/), so each practice looks here as on its page;
// the pregnant woman's torso is what breathes, as on the prenatal page
const PRACTICES: { clave: ClavePractica; ruta: string; viewBox: string; torso?: string; Drawing: () => ReactNode; flower: string }[] = [
  {
    clave: "prenatal",
    ruta: "/yoga-prenatal-geneve",
    viewBox: "0 0 400 520",
    torso: "180 300",
    Drawing: Embarazada,
    flower: "-top-3 -left-2 w-11 lg:-top-4 lg:-left-3 lg:w-14",
  },
  {
    clave: "postPartum",
    ruta: "/yoga-post-partum-geneve",
    viewBox: "0 0 400 520",
    Drawing: Posparto,
    flower: "-top-3 -right-2 w-9 lg:-top-3 lg:-right-3 lg:w-12",
  },
  {
    clave: "dynamique",
    ruta: "/cours-de-yoga-geneve",
    viewBox: "0 0 560 420",
    Drawing: Guerrier,
    flower: "-bottom-2 -left-2 w-10 lg:-bottom-3 lg:-left-3 lg:w-14",
  },
];

/**
 * The Home's second scene, after the cover: her three practices, prenatal, post-partum and dynamic yoga, one card
 * each, so that the site reads as hers and not as a prenatal one (Sofia, 2026-12-01). They sit on a green card
 * that comes in and goes as the trimesters' card does on the prenatal page (Facundo, 2026-12-09): it rises over
 * the waiting hero as a dome that swells and squares, what it holds settling as it squares (CoursesArrival), and
 * it leaves as a card with the page around it and the garden's dark plants at its foot. Each practice is its own
 * drawing standing in a sand frame, breathing with the site, with Sofia's flower on one corner; under it when it
 * is for, the name, one sentence re-cut from its page, and the outlined pill, light on the green. The whole card
 * is the link. No photos: the photos are the hero's. Group, private and park are not cards of their own: they
 * stay on «Par où commencer ?»'s classes row. On a phone the frame stands beside the name, and the sentence and
 * the pill go under both. On a computer the three cards are one height and each pill stands at the foot of its
 * card, so the three line up whatever the length of the sentence above them. Why cards and not a pinned scene
 * or a running strip: docs/superpowers/specs/2026-12-08-home-courses-section-design.md
 */
export async function Courses({ t }: { t: TextosCourses }) {
  const idioma = await idiomaActual();
  return (
    <CoursesArrival id="pratiques">
      {/* the garden's dark plants at the card's foot, as on the trimesters' card: on a computer */}
      <div data-arrive aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] max-lg:hidden">
        <SidePlants dark className="absolute -bottom-3 left-[1.5%] w-[min(13vw,24svh,12rem)]" />
        <SidePlants dark className="absolute right-[1.5%] -bottom-3 w-[min(13vw,24svh,12rem)] -scale-x-100" />
      </div>
      <div data-arrive className="contenedor relative pt-[clamp(5.5rem,11vw,8.5rem)] pb-[clamp(3.5rem,8vw,5rem)] lg:pb-[clamp(10rem,24svh,14rem)]">
        <div className="max-w-[44rem]">
          <h2 className="titre text-[clamp(2.6rem,6.4vw,5rem)]">
            {t.titulo[0]} <span className="mano inline-block text-[1.1em] text-salvia">{t.titulo[1]}</span>
          </h2>
          <p className="mt-5 max-w-[34rem] text-[1.15rem] leading-relaxed text-pagina/85">{t.intro}</p>
        </div>
        <ul className="mt-10 grid gap-y-10 lg:mt-14 lg:grid-cols-3 lg:gap-x-6" aria-label={t.aria}>
          {PRACTICES.map(({ clave, ruta, viewBox, torso, Drawing, flower }) => {
            const item = t.items[clave];
            return (
              <li key={clave} className="group relative grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-5 gap-y-5 pt-6 lg:flex lg:flex-col lg:gap-y-0">
                <Trait dark />
                {/* the frame clips the drawing to its corners; the flower stands on the frame, so it is outside it */}
                <div className="relative">
                  <div className="aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-arena transition-colors duration-500 ease-souple group-hover:bg-salvia-clara lg:rounded-[2rem]">
                    <IlustracionQueRespira entrance="scroll" viewBox={viewBox} torso={torso} etiqueta={item.dibujo} className="h-full w-full p-[8%]">
                      <Drawing />
                    </IlustracionQueRespira>
                  </div>
                  <Bloom className={flower} />
                </div>
                <div className="self-center lg:mt-6 lg:self-stretch">
                  <p className="text-[1rem] leading-snug opacity-85">{item.para}</p>
                  <h3 className="titre mt-1 text-[clamp(1.9rem,6vw,2.4rem)] lg:text-[clamp(1.9rem,2.4vw,2.6rem)]">{item.nombre}</h3>
                </div>
                <div className="col-span-2 lg:flex lg:flex-1 lg:flex-col">
                  <p className="max-w-[26rem] text-[1.1rem] leading-relaxed">{item.texto}</p>
                  <p className="mt-5 lg:mt-auto lg:pt-5">
                    <Link className={`${PILL_ON_DARK} after:absolute after:inset-0`} href={rutaEn(idioma, ruta)}>
                      {item.ver}
                      <span className="transition-transform duration-300 ease-souple group-hover/pill:translate-x-1" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </CoursesArrival>
  );
}
