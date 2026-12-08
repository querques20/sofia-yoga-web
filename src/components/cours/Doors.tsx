import Link from "next/link";
import type { ReactNode } from "react";
import { rutaEn, type Idioma } from "@/lib/idiomas";
import { Bloom } from "../scene/Bloom";
import { SidePlants } from "../scene/SidePlants";
import { StoryStop } from "../scene/StoryStop";
import { Breathing } from "./Breathing";
import { Figure } from "./Figure";
import { Tree } from "./Tree";
import { Unroll } from "./Unroll";

export type DoorId = "groupe" | "parc" | "prive";
export type Door = { id: DoorId; titulo: string; texto: ReactNode; ver: string };
export type TextosDoors = {
  titulo: string;
  /** the sentence under the title, said as the stop arrives */
  frase: ReactNode;
  doors: [Door, Door, Door];
  /** the line under the doors: she also teaches in companies. Its link opens WhatsApp with the question written */
  entreprise: { texto: string; enlace: string };
};

// where each door leads: the group and the park classes are told further down this page, the private class has
// a page of its own (`page`: a route to translate, not an anchor). And each mat's colour: the palette's three
// light ones, and a deeper tone for its roll
const DOORS: Record<DoorId, { href: string; page?: boolean; mat: string; roll: string }> = {
  groupe: { href: "#groupe", mat: "bg-celeste-clara", roll: "bg-celeste" },
  parc: { href: "#parc", mat: "bg-salvia-clara", roll: "bg-salvia" },
  prive: { href: "/cours-prives-yoga-geneve", page: true, mat: "bg-arena", roll: "bg-[#CBB8A2]" },
};

/** what is drawn on each mat: three small figures sitting together (the group), a figure in tree pose under a tree
 *  (the park), one figure with her flower (the private class). The figures breathe with the site */
function OnTheMat({ id }: { id: DoorId }) {
  if (id === "groupe") {
    return (
      <div className="flex items-end justify-center gap-3">
        {(["sky", "sofia", "earth"] as const).map((outfit) => (
          <Breathing key={outfit} className="w-20 lg:w-24">
            <Figure pose="seated" outfit={outfit} />
          </Breathing>
        ))}
      </div>
    );
  }
  if (id === "parc") {
    return (
      <div className="relative flex items-end justify-center">
        <Tree className="h-24 w-20 lg:h-28 lg:w-24" />
        <Breathing sway className="-ml-5 w-24 lg:w-28">
          <Figure pose="tree" />
        </Breathing>
      </div>
    );
  }
  return (
    <div className="relative flex items-end justify-center">
      <Breathing className="w-28 lg:w-32">
        <Figure pose="warrior" />
      </Breathing>
      <Bloom className="-top-2 -left-6 w-9 lg:-left-8 lg:w-11" />
    </div>
  );
}

/**
 * The first stop of the classes page: the three ways to take the class, as three doors (Facundo, 2026-12-08: «un
 * hero, algo de data y tres puertas», and that what moves should be yoga). Each door is a mat in one of the
 * palette's light colours, laid out as the reader gets there: it unrolls from its top edge under a roll that
 * travels down (`Unroll`). On it, drawn figures that breathe with the site, the way's name, one line and where it
 * leads; the whole mat is the link, and it lifts a little under the pointer. The group and the park doors lead
 * down this page, to their own stop; the private one leads to its page. Under them, one line says she teaches in
 * companies too, with the WhatsApp message written. The garden's plants stand at both sides on a computer and
 * grow as the stop arrives. A stop of `StoryArrival`
 */
export function Doors({ t, idioma, entreprise }: { t: TextosDoors; idioma: Idioma; entreprise: string }) {
  return (
    <StoryStop id="formats">
      <div className="relative w-full">
        <h2 className="titre text-[clamp(2.3rem,4.8vw,3.8rem)]">{t.titulo}</h2>
        <p className="story-say entra mx-auto mt-5 max-w-[30rem] text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.25] text-balance">{t.frase}</p>
        <SidePlants className="story-plants entra absolute -bottom-[6.2rem] left-0 w-[clamp(9rem,17vw,15rem)] max-lg:hidden" />
        <SidePlants className="story-plants entra absolute right-0 -bottom-[6.2rem] w-[clamp(9rem,17vw,15rem)] -scale-x-100 max-lg:hidden" />
      </div>
      <Unroll className="relative mt-10 w-full lg:mt-16">
        <ul className="grid gap-5 lg:grid-cols-3 lg:gap-6">
          {t.doors.map((door) => {
            const way = DOORS[door.id];
            return (
              <li key={door.id} className="relative">
                <Link
                  href={way.page ? rutaEn(idioma, way.href) : way.href}
                  data-mat
                  className={`group flex h-full flex-col items-center rounded-[1.5rem] px-7 pt-9 pb-8 text-center transition-transform duration-500 ease-souple hover:-translate-y-1 lg:pt-11 lg:pb-10 ${way.mat}`}
                >
                  <div className="flex h-28 items-end transition-transform duration-500 ease-souple group-hover:scale-105 lg:h-32">
                    <OnTheMat id={door.id} />
                  </div>
                  <h3 className="titre mt-5 text-[clamp(1.9rem,3.2vw,2.6rem)]">{door.titulo}</h3>
                  <p className="mt-2 max-w-[19rem] text-[1.05rem] leading-relaxed opacity-80">{door.texto}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[1.02rem] font-bold">
                    {door.ver}
                    <span className="transition-transform duration-300 ease-souple group-hover:translate-x-1" aria-hidden="true">
                      →
                    </span>
                  </span>
                </Link>
                {/* the roll the mat comes out of: it travels down the mat's edge as it unrolls, then it is gone */}
                <span data-roll aria-hidden="true" className={`pointer-events-none absolute inset-x-1 top-0 h-4 -translate-y-1/2 rounded-full opacity-0 shadow-[0_4px_10px_rgba(57,70,58,0.18)] ${way.roll}`} />
              </li>
            );
          })}
        </ul>
      </Unroll>
      {/* a fourth way, said in one line and not as a door: she teaches in companies too, but whether she offers it
          as a service of its own is hers to confirm (Facundo, 2026-12-08: it is worth a mention) */}
      <p className="story-then entra mt-10 max-w-[36rem] text-[1.15rem] leading-relaxed lg:mt-12">
        {t.entreprise.texto}{" "}
        <a className="enlace font-bold" href={entreprise} target="_blank" rel="noopener noreferrer">
          {t.entreprise.enlace}
        </a>
      </p>
    </StoryStop>
  );
}
