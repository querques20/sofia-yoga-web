"use client";

import { gsap } from "@/lib/gsap";
import { Posparto } from "../ilustraciones/Posparto";
import { crecerPlanta } from "../programme/panza";
import { Planta } from "../programme/PanzaQueCrece";
import { Parte } from "../programme/Parte";
import { ThreeSteps, type PictureScene } from "../scene/ThreeSteps";

export type TextosIntensityScene = {
  /** the title in two parts: the second is written by hand */
  titulo: [string, string];
  /** one line under the title */
  intro: string;
  etapasAria: string;
  /** the names of the four boxes: two at each side of the mother */
  cuerpo: string;
  energia: string;
  practica: string;
  intensidad: string;
  /** the three periods, in the order they come after the birth */
  etapas: { nombre: string; cuerpo: string; energia: string; practica: string; intensidad: string }[];
};

// the four boxes: which of the period's lines each holds, its shape's colour, and the side it stands on
const BOXES = [
  { key: "cuerpo", color: "var(--color-salvia)", clase: "forma-yang", side: 0 },
  { key: "energia", color: "color-mix(in srgb, var(--color-violeta) 55%, white)", clase: "forma-yin", side: 0 },
  { key: "practica", color: "var(--color-celeste)", clase: "forma-yang", side: 1 },
  { key: "intensidad", color: "var(--color-violeta)", clase: "forma-yin", side: 1 },
] as const;
const SIDES = ["lg:col-start-1 lg:justify-self-end", "lg:col-start-3 lg:justify-self-start"];

// how she is at the second period and at the third: how pale the picture still is (the veil over it), how far
// she still leans forward, how tall she stands
const BETTER = [
  { veil: 0.2, lean: 1.1, tall: 0.985 },
  { veil: 0, lean: 0, tall: 1 },
];

// the mother with her baby: she comes in when the frame shows, and the plant beside her grows and flowers as the
// three steps are told, as the pregnant woman's does with the trimesters. She changes too (owner, 2026-12-04:
// the woman should show some progress of her own): in the first weeks the picture is pale and she leans a
// little forward; period by period she gets her colour back and stands up straight
function animateMother({ timeline, q, changes, frame }: PictureScene) {
  const backToTheStart = crecerPlanta(timeline, q, changes, 0.8);
  const veil = q(".mother-veil");
  const figure = q(".ilus-figura");
  gsap.set(veil, { opacity: 0.42 });
  gsap.set(figure, { rotation: 2.4, scale: 0.97, transformOrigin: "50% 100%" });
  changes.forEach((at, i) => {
    const better = BETTER[Math.min(i, BETTER.length - 1)];
    timeline.to(veil, { opacity: better.veil, duration: 0.8, ease: "power1.inOut" }, at);
    timeline.to(figure, { rotation: better.lean, scale: better.tall, duration: 0.8, ease: "power1.inOut" }, at);
  });
  const onEnter = () => ({ trigger: frame, start: "top 78%", once: true });
  gsap.from(q(".panza-planta"), { scale: 0.4, opacity: 0, transformOrigin: "50% 100%", duration: 1.1, delay: 0.25, ease: "power3.out", scrollTrigger: onEnter() });
  gsap.from(q(".ilus-figura"), { y: 22, opacity: 0, duration: 1.2, delay: 0.15, ease: "power3.out", scrollTrigger: onEnter() });
  return backToTheStart;
}

/**
 * «Ton corps, après la naissance»: the months after the birth told in three periods, with what happens in the
 * body, how it can feel, what the practice does then and how hard it is (owner, 2026-12-04: by time and not by
 * intensity, fuller than the trimesters' card, two small boxes at each side of a large one with the woman). It is
 * the dark card that rises over the look at a class and holds the screen (ThreeSteps): the period's name changes
 * letter by letter, the four boxes' lines change with it, the plant beside the mother grows and flowers, and
 * she gets her colour back and stands up straight.
 * The periods follow Sofia's own order (the check, the pelvic-floor rehabilitation, then movement), so the first
 * is before her class. The lines are ours and provisional: plain words, no figure, nothing that needs a source
 * (her rule). What the health bodies say by week is in docs/research, not on the page
 */
export function IntensityScene({ id, t }: { id: string; t: TextosIntensityScene }) {
  return (
    <ThreeSteps
      id={id}
      title={t.titulo}
      intro={<p>{t.intro}</p>}
      stepsLabel={t.etapasAria}
      steps={t.etapas.map((etapa) => ({
        key: etapa.nombre,
        name: etapa.nombre,
        spoken: BOXES.map((box) => `${t[box.key]}. ${etapa[box.key]}`).join(" "),
      }))}
      leaves={false}
      compact
      animatePicture={animateMother}
    >
      {/* on a computer two boxes stand at each of her sides, on the card, and she stands in the pale frame between;
          on a phone the four are a column the width of the frame, and she is small beside the period's name */}
      <div className="col-span-2 flex flex-col justify-center gap-1.5 lg:contents">
        {SIDES.map((place, side) => (
          <div key={place} className={`flex flex-col gap-1.5 lg:row-span-2 lg:row-start-1 lg:w-[clamp(15rem,24vw,22rem)] lg:gap-[clamp(0.6rem,1.6svh,1rem)] lg:text-pagina ${place}`}>
            {BOXES.filter((box) => box.side === side).map((box) => (
              <Parte key={box.key} small clase={box.clase} color={box.color} etiqueta={t[box.key]} pila={`pila-${box.key}`} lineas={t.etapas.map((etapa) => ({ cual: etapa.nombre, texto: etapa[box.key] }))} />
            ))}
          </div>
        ))}
      </div>
      <div className="max-lg:absolute max-lg:top-2 max-lg:right-4 max-lg:h-[6rem] max-lg:w-[4.25rem] lg:col-start-2 lg:row-start-2 lg:mt-[clamp(0.25rem,1.2svh,0.75rem)] lg:mb-[clamp(1rem,3svh,1.75rem)] lg:h-[min(42svh,26rem)] lg:w-[min(30svh,18.5rem)] lg:justify-self-center">
        {/* standing on the bottom: on a phone the room is taller than the drawing */}
        <svg viewBox="64 44 320 456" preserveAspectRatio="xMidYMax meet" className="h-full w-full overflow-visible" aria-hidden="true">
          <Posparto />
          {/* the veil that leaves her pale in the first weeks: the frame's own colour, so it has no edge. Clear
              unless the scene is animated */}
          <rect className="mother-veil" x="64" y="44" width="320" height="456" fill="var(--color-arena)" opacity="0" />
          <Planta />
        </svg>
      </div>
    </ThreeSteps>
  );
}
