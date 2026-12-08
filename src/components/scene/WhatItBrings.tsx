import { Figure } from "../cours/Figure";
import type { PoseId } from "../cours/poses";
import { Line } from "./WashingLine";

/** `pose`: the mark is a figure in that pose instead of the drawing of its id (the classes page), growing from her
 *  feet as the stop arrives */
export type Bring = { id: "breath" | "back" | "strength" | "calm" | "you" | "floor"; pose?: PoseId; titulo: string; texto: string };
export type TextosWhatItBrings = { titulo: string; items: Bring[] };

/** the small drawing over each line, by hand: the breath's two waves, the back's curve, a tree for strength, a
 *  moon for calm, a heart for the moment of one's own, a hammock for the pelvic floor */
function BringMark({ id, pose, bare = false }: { id: Bring["id"]; pose?: PoseId; bare?: boolean }) {
  return (
    <span className={bare ? "flex" : "flex h-16 w-16 items-center justify-center rounded-full bg-salvia-clara ring-[0.4rem] ring-pagina"} aria-hidden="true">
      {pose ? (
        <Figure pose={pose} grow className="h-14 w-14" />
      ) : (
      <svg viewBox="0 0 32 32" className={`text-violeta ${bare ? "h-9 w-9" : "h-8 w-8"}`} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        {id === "breath" && (
          <>
            <path d="M4 12 C 8 7 12 17 16 12 S 24 7 28 12" />
            <path d="M4 21 C 8 16 12 26 16 21 S 24 16 28 21" />
          </>
        )}
        {id === "back" && (
          <>
            <circle cx="16" cy="5" r="2.4" />
            <path d="M16 10 C 11 14 21 18 16 22 C 13 25 17 27 16 29" />
          </>
        )}
        {id === "strength" && (
          <>
            <path d="M16 19 C 9 19 6 14 8 10 C 9 6 14 4 16 6 C 18 4 23 6 24 10 C 26 14 23 19 16 19 Z" />
            <path d="M16 14 V 28 M11 28 H 21" />
          </>
        )}
        {id === "calm" && <path d="M21 5 C 14 6 9 12 10 18 C 11 24 17 28 24 26 C 18 25 15 20 16 14 C 16.5 10 18 7 21 5 Z" />}
        {id === "you" && <path d="M16 27 C 7 20 4 14 7 10 C 10 6 15 8 16 12 C 17 8 22 6 25 10 C 28 14 25 20 16 27 Z" />}
        {id === "floor" && (
          <>
            <path d="M5 10 C 8 24 24 24 27 10" />
            <path d="M5 10 H 9 M23 10 H 27" />
            <circle cx="16" cy="13" r="2.6" />
          </>
        )}
      </svg>
      )}
    </span>
  );
}

const LEAF = "M0 0 C 4 -13 17 -21 31 -19 C 28 -6 15 3 0 0 Z";
const PETALS = [0, 60, 120, 180, 240, 300];
const BUD = [-24, 0, 24];

/** the bud the prenatal stem ends in, about to open; `at` puts its foot on the stem's end and turns it */
function Bud({ at }: { at: string }) {
  return (
    <g transform={at} fill="#F5EFE9" stroke="#7A6193" strokeWidth="2.4">
      <path d="M0 0 C -5 -2 -10 -7 -11 -13 C -5 -12 -1 -7 0 0 Z M0 0 C 5 -2 10 -7 11 -13 C 5 -12 1 -7 0 0 Z" fill="#A9BCA1" stroke="none" />
      {BUD.map((turn) => (
        <ellipse key={turn} cx="0" cy="-10" rx="6.5" ry="17" transform={`translate(0 -10) rotate(${turn})`} />
      ))}
    </g>
  );
}

/** the classes page's bough: a branch of the park's tree, which stands off the page at the left, running across the
 *  five marks with a leaf between each two and ending in a cluster of leaves. Drawn from the tree when the stop
 *  arrives (`story-draw`); its leaves open along it */
function Bough() {
  return (
    <>
      <path className="story-draw" d="M-30 28 C 40 42 110 60 200 60 Q 300 70 400 60 T 600 60 T 800 60 T 1000 60 C 1060 60 1112 70 1150 92" fill="none" stroke="#B59C80" strokeWidth="6" strokeLinecap="round" />
      {[300, 500, 700, 900].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i % 2 ? 67 : 53}) scale(1.15 ${i % 2 ? -1.15 : 1.15})`}>
          <path className="story-grow" d={LEAF} fill={i % 2 ? "#8CA688" : "#A9BCA1"} />
        </g>
      ))}
      <g className="story-grow" transform="translate(1150 92)">
        <path d={LEAF} fill="#A9BCA1" transform="rotate(-20) scale(1.2)" />
        <path d={LEAF} fill="#8CA688" transform="rotate(40) scale(1.1 -1.1)" />
        <path d={LEAF} fill="#C5D2BF" transform="rotate(-70) scale(0.9)" />
      </g>
    </>
  );
}

// the upright stem of a phone, in px of a 16 px root: a room for the bud, one row of ROW per line, a room for the
// hill. The rows are that tall in the page too (`h-[7.5rem]`, `pt-[5rem]`, `pb-[4rem]`), so each mark sits on it
const TOP = 80;
const ROW = 120;
const FOOT = 64;

/** the prenatal page's plant: it comes out of a hill, carries the five marks with a leaf between each two, and
 *  ends in a bud. On a computer it runs across, from the hill at the left to the bud at the right, and is drawn
 *  from its start when the stop arrives (`story-draw`); on a phone five do not fit across, so it stands upright
 *  and grows from its foot (`story-grow`). Decoration */
function Stem({ rows, across = "stem" }: { rows: number; across?: "stem" | "branch" }) {
  const height = TOP + rows * ROW + FOOT;
  const foot = height - 14;
  // one bend per row, to one side and then the other (each `T` mirrors the bend before it), up to the bud
  const bends = Array.from({ length: rows - 1 }, (_, i) => `T 40 ${i === rows - 2 ? 62 : foot - (i + 2) * ROW}`).join(" ");
  return (
    <>
      <svg viewBox={`0 0 80 ${height}`} className="story-plants entra pointer-events-none absolute top-0 left-0 w-20 overflow-visible lg:hidden" style={{ height: `${height / 16}rem` }} aria-hidden="true">
        <path d={`M-64 ${height} C -40 ${height - 62} 120 ${height - 62} 144 ${height} Z`} className="fill-salvia-clara" />
        <g className="story-grow">
          <path d={`M40 ${foot} Q 47 ${foot - ROW / 2} 40 ${foot - ROW} ${bends}`} fill="none" stroke="#8CA688" strokeWidth="3.5" strokeLinecap="round" />
          {Array.from({ length: rows - 1 }, (_, i) => (
            <path key={i} d={LEAF} fill={i % 2 ? "#8CA688" : "#A9BCA1"} transform={`translate(40 ${TOP + (i + 1) * ROW}) scale(${i % 2 ? -1 : 1} 1)`} />
          ))}
          <Bud at="translate(40 64)" />
        </g>
      </svg>
      {/* across: the marks stand at 200, 400… of its 1200, the middles of the five columns between its two rooms */}
      <svg viewBox="0 0 1200 120" data-grow-along className="story-plants entra pointer-events-none absolute inset-x-0 top-[10.25rem] w-full -translate-y-1/2 overflow-visible max-lg:hidden" aria-hidden="true">
        {across === "stem" ? (
          <>
            <path d="M-24 122 C 6 68 112 68 142 122 Z" className="fill-salvia-clara" />
            <path className="story-draw" d="M58 100 C 92 72 140 58 200 60 Q 300 46 400 60 T 600 60 T 800 60 T 1000 60 C 1050 54 1112 62 1142 42" fill="none" stroke="#8CA688" strokeWidth="3.5" strokeLinecap="round" />
            {[300, 500, 700, 900].map((x, i) => (
              <g key={x} transform={`translate(${x} ${i % 2 ? 66 : 54}) scale(1 ${i % 2 ? -1 : 1})`}>
                <path className="story-grow" d={LEAF} fill={i % 2 ? "#8CA688" : "#A9BCA1"} />
              </g>
            ))}
            <g className="story-grow">
              <Bud at="translate(1142 42) rotate(52)" />
            </g>
          </>
        ) : (
          <Bough />
        )}
      </svg>
    </>
  );
}

/** one of the two plants in flower the postnatal line is tied to, on a computer. Decoration */
function Post({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 60 240" className={`story-plants entra pointer-events-none absolute top-0 h-[15rem] w-[3.75rem] overflow-visible max-lg:hidden ${className}`} aria-hidden="true">
      <g className="story-grow">
        <path d="M30 240 C 28 180 32 110 30 44" fill="none" stroke="#8CA688" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M30 150 C 16 148 6 138 5 126 C 19 127 29 137 30 150 Z" fill="#A9BCA1" />
        <path d="M30 192 C 44 190 54 180 55 168 C 41 169 31 179 30 192 Z" fill="#8CA688" />
        <path d="M12 240 C 14 229 18 226 22 240 M40 240 C 42 228 47 226 49 240" fill="none" stroke="#A9BCA1" strokeWidth="2.6" strokeLinecap="round" />
        <g transform="translate(30 26) scale(0.8)" fill="#F5EFE9" stroke="#7A6193" strokeWidth="2.6">
          {PETALS.map((turn) => (
            <ellipse key={turn} cx="0" cy="-15" rx="7" ry="14" transform={`rotate(${turn})`} />
          ))}
          <circle r="4" fill="#7A6193" stroke="none" />
        </g>
      </g>
    </svg>
  );
}

// the postnatal cloths: how each hangs, and how much lower the line is where it sags towards the middle
const TILT = ["-rotate-2", "rotate-[1.5deg]", "-rotate-1", "rotate-2", "-rotate-[1.5deg]"];
const SAG = ["", "lg:mt-[6px]", "lg:mt-[9px]", "lg:mt-[6px]", ""];
const PEG = "absolute -top-3 h-6 w-[0.4rem] rounded-[0.15rem] bg-[#CBB8A2]";

/**
 * «Ce que la pratique t’apporte»: what the practice brings, in five short lines (owner, 2026-12-04: a fuller
 * information section on each class page, after references; then: across and not upright, so that it is not so
 * tall, and the two pages must not look alike). The comparable yoga pages give this as a bullet list beside a
 * photo; the form is from the illustrated references, where a drawing carries the section and there is no grid
 * of text boxes (stayveluwe.com, hibobbie.com): docs/research/2026-12-03-prenatal-postnatal-experience.md.
 * `stem`, the prenatal page: one plant from a hill to a bud, the five marks on it, the lines over and under it
 * in turn. `line`, the postnatal page: its washing line, tied to two plants in flower, the five marks on small
 * cloths pegged to it, the lines under them. `branch`, the classes page: a bough of the park's tree running across,
 * the five marks along it, the lines over and under it as on the stem. On a phone five do not fit across: the stem stands upright with the
 * lines at its right, and the cloths hang in twos. The lines are ours and provisional until Sofia reads them:
 * they stay with what a mother feels and does and with what she has said of her exercises, and none needs a
 * source (her rule). It is the whole of the page's information: the small section that closed it (`Avant de
 * venir`, `Périnée et diastase`) was taken out, to be settled with Sofia (owner, 2026-12-04). A stop of
 * `StoryArrival`
 */
export function WhatItBrings({ id, t, kind }: { id: string; t: TextosWhatItBrings; kind: "stem" | "line" | "branch" }) {
  return (
    <section id={id} data-stop className="scroll-mt-24 py-[clamp(4.5rem,10vw,8rem)]">
      <div className="mx-auto flex w-full max-w-[78rem] flex-col items-center px-6">
        <h2 className="titre text-center text-[clamp(2.3rem,4.8vw,3.8rem)] text-balance">{t.titulo}</h2>
        {kind !== "line" ? (
          <div className="relative mt-8 w-full max-w-[22rem] lg:mt-6 lg:max-w-none">
            <Stem rows={t.items.length} across={kind} />
            <ul className="relative pt-[5rem] pb-[4rem] lg:grid lg:grid-cols-5 lg:px-[8.333%] lg:py-0">
              {t.items.map((item, i) => (
                <li key={item.id} className="story-then entra grid h-[7.5rem] grid-cols-[5rem_minmax(0,1fr)] items-center gap-x-4 lg:h-auto lg:grid-cols-1 lg:grid-rows-[8rem_4.5rem_8rem] lg:justify-items-center lg:gap-x-0 lg:text-center">
                  <span className="flex justify-center lg:row-start-2">
                    <BringMark id={item.id} pose={item.pose} />
                  </span>
                  <div className={i % 2 ? "lg:row-start-1 lg:self-end lg:pb-3" : "lg:row-start-3 lg:self-start lg:pt-3"}>
                    <h3 className="titre text-[clamp(1.4rem,1.9vw,1.75rem)] text-balance">{item.titulo}</h3>
                    {/* two lines at most on a computer (owner, 2026-12-04): a third pushed the text over the stem too high */}
                    <p className="mt-1.5 text-[1rem] leading-snug text-pretty opacity-80 lg:px-1 lg:text-[clamp(0.9rem,1.2vw,1rem)] lg:text-balance">{item.texto}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="relative mt-10 w-full lg:mt-6">
            <Post className="left-0" />
            <Post className="right-0 -scale-x-100" />
            <Line tied inset="1.875rem" className="top-[3.75rem] max-lg:hidden" />
            <ul className="relative grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-5 lg:gap-y-0 lg:px-[4.5rem] lg:pt-[4.5rem]">
              {t.items.map((item, i) => (
                <li key={item.id} data-hung className={`story-then entra relative flex flex-col items-center pt-6 text-center lg:pt-0 ${SAG[i % SAG.length]} ${i === t.items.length - 1 ? "max-lg:col-span-2 max-lg:mx-auto max-lg:w-[calc(50%-0.5rem)]" : ""}`}>
                  {/* on a phone each hangs from its own stretch of line: side by side the stretches meet */}
                  <Line className="-inset-x-2 top-[1.0625rem] w-[calc(100%+1rem)] lg:hidden" />
                  <span className={`relative flex h-[5.5rem] w-[5.5rem] items-center justify-center rounded-[1.1rem] bg-salvia-clara ${TILT[i % TILT.length]}`}>
                    <span className={`${PEG} left-4`} aria-hidden="true" />
                    <span className={`${PEG} right-4`} aria-hidden="true" />
                    <BringMark id={item.id} pose={item.pose} bare />
                  </span>
                  <h3 className="titre mt-4 text-[clamp(1.4rem,1.9vw,1.75rem)] text-balance">{item.titulo}</h3>
                  <p className="mt-1.5 max-w-[13rem] text-[1rem] leading-snug text-balance opacity-80 lg:max-w-none lg:px-1 lg:text-[clamp(0.9rem,1.2vw,1rem)]">{item.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
