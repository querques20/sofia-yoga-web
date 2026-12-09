import type { ReactNode } from "react";
import { Magnetique } from "../Magnetique";
import { SidePlants } from "./SidePlants";

type Mark = "where" | "when" | "price" | "who";
/** one practical fact: its name, what is known of it (said large), and one small line */
export type FactBox = { mark: Mark; title: string; value: ReactNode; detail: ReactNode };

type Props = {
  id: string;
  title: string;
  /** one line under the title */
  lead: string;
  /** the practical facts, four boxes of one shape */
  boxes: FactBox[];
  /** the button under them: it opens WhatsApp with the page's question written */
  button: string;
  href: string;
};

const SAND = "#E6D8C7";
const PAGE = "#F5EFE9";
const INK = "#39463A";
const VIOLET = "#7A6193";
const WINDOW = "M0 5 C 0 2.2 2.2 0 5 0 H 35 C 37.8 0 40 2.2 40 5 V 37 C 40 39.8 37.8 42 35 42 H 5 C 2.2 42 0 39.8 0 37 Z";
const DOORWAY = "M140 230 L 140 172 C 140 158 150 148 160 148 C 170 148 180 158 180 172 L 180 230 Z";

/** the small drawing over each box: a pin, the sun on the horizon, a price tag, Sofia's flower */
function FactMark({ id }: { id: Mark }) {
  return (
    <svg viewBox="0 0 56 56" className="h-14 w-14" fill="none" stroke={VIOLET} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="28" cy="28" r="26" fill="#DDE4D9" stroke="none" />
      {id === "where" && (
        <>
          <path d="M28 44 C 20 34 15 28 15 22 C 15 14.8 20.8 9 28 9 C 35.2 9 41 14.8 41 22 C 41 28 36 34 28 44 Z" />
          <circle cx="28" cy="22" r="4.5" />
        </>
      )}
      {id === "when" && <path d="M12 37 H 44 M 18 37 C 18 31.5 22.5 27 28 27 C 33.5 27 38 31.5 38 37 M 28 15 V 20 M 15.5 23.5 L 19 27 M 40.5 23.5 L 37 27" />}
      {id === "price" && (
        <>
          <path d="M13 29 L 26.5 15.5 H 40.5 V 29.5 L 27 43 Z" />
          <circle cx="34.5" cy="21.5" r="2.2" />
        </>
      )}
      {id === "who" && (
        <>
          {[0, 60, 120, 180, 240, 300].map((turn) => (
            <ellipse key={turn} cx="28" cy="19.5" rx="4" ry="8" transform={`rotate(${turn} 28 28)`} />
          ))}
          <circle cx="28" cy="28" r="2.6" fill={VIOLET} stroke="none" />
        </>
      )}
    </svg>
  );
}

/** the house of the opening, seen from the front at the end of the day. Its windows are dark and its door shut
 *  until the reader arrives: then they light and the door opens (`story-light`, StoryArrival) */
function HouseAtDusk({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 320 230" className={className}>
      <rect x="204" y="34" width="24" height="56" rx="3" fill="#D8C5B0" />
      <rect x="200" y="30" width="32" height="9" rx="3" fill="#CBB8A2" />
      <rect x="78" y="106" width="164" height="124" fill={SAND} />
      <rect x="78" y="106" width="164" height="14" fill={INK} opacity="0.1" />
      <path d="M52 112 L 92 44 C 94 40 98 38 103 38 L 217 38 C 222 38 226 40 228 44 L 268 112 Z" fill="#6F8A70" />
      <g fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" opacity="0.16">
        <path d="M86 62 H 234" />
        <path d="M72 86 H 248" />
      </g>
      {[96, 184].map((x) => (
        <g key={x} transform={`translate(${x} 138)`}>
          <path d={WINDOW} fill={INK} opacity="0.5" />
          <path className="story-light entra" d={WINDOW} fill={PAGE} />
          <path d="M20 0 V 42 M 0 21 H 40" fill="none" stroke={SAND} strokeWidth="3" />
          <rect x="-5" y="42" width="50" height="9" rx="3" fill="#CBB8A2" />
          <g fill="#7F9A7C">
            <ellipse cx="6" cy="40" rx="6" ry="4" />
            <ellipse cx="21" cy="39" rx="7" ry="4.5" />
            <ellipse cx="35" cy="40" rx="6" ry="4" />
          </g>
          <g fill={VIOLET}>
            <circle cx="4" cy="36" r="2.6" />
            <circle cx="15" cy="34" r="2.6" />
            <circle cx="27" cy="35" r="2.6" />
            <circle cx="38" cy="36" r="2.4" />
          </g>
        </g>
      ))}
      <path d={DOORWAY} fill={VIOLET} />
      <circle cx="172" cy="196" r="2.6" fill={PAGE} />
      {/* open: the light of the room, and the door's leaf seen from its edge */}
      <g className="story-light entra">
        <path d={DOORWAY} fill={PAGE} />
        <path d="M140 230 L 140 172 C 140 162 145 154 151 150 L 151 226 Z" fill={VIOLET} />
      </g>
    </svg>
  );
}

/**
 * The end of the prenatal page (owner, 2026-12-04: the practical part reworked with the page's drawings and
 * arrivals): the day ends, the sun goes down behind a hill of sand and the house of the opening stands on it.
 * On the hill, the title and one line, the practical facts in four boxes of one shape, each under its small
 * drawing, then the button.
 * Arriving lights the windows and opens the door, grows the plants and brings the boxes one after the other
 * (it is a stop of `StoryArrival`). The facts are text, for Google too
 */
export function ComeHome({ id, title, lead, boxes, button, href }: Props) {
  return (
    <section id={id} data-stop className="relative overflow-x-clip pt-[clamp(4rem,9vw,7rem)]">
      <div className="relative mx-auto h-[clamp(9.5rem,20vw,15rem)] max-w-[74rem]" aria-hidden="true">
        {/* the sun going down behind the hill: warm, with its glow, so it is not taken for a bump of the hill */}
        <div className="dusk-sun absolute right-[24%] -bottom-[clamp(2rem,4.4vw,3.6rem)] aspect-square w-[clamp(4.5rem,9.5vw,8rem)] rounded-full bg-[#E9B58F] shadow-[0_0_0_clamp(0.6rem,1.4vw,1.2rem)_rgb(233_181_143/0.28),0_0_0_clamp(1.4rem,3.2vw,2.8rem)_rgb(233_181_143/0.12)] max-sm:right-[5%]" />
        <SidePlants className="story-plants entra absolute -bottom-6 left-[1%] w-[clamp(6.5rem,15vw,13rem)] max-sm:hidden" />
        <SidePlants className="story-plants entra absolute right-[1%] -bottom-6 w-[clamp(6.5rem,15vw,13rem)] -scale-x-100 max-sm:hidden" />
        <HouseAtDusk className="absolute -bottom-1 left-1/2 h-full -translate-x-1/2 overflow-visible" />
      </div>
      {/* the hill: its crest is under the house */}
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="relative block h-[clamp(2.5rem,6vw,5rem)] w-full" fill={SAND} aria-hidden="true">
        <path d="M0 80 L 0 50 C 240 22 480 6 720 6 C 960 6 1200 22 1440 50 L 1440 80 Z" />
      </svg>
      <div className="relative -mt-px bg-arena pt-[clamp(1.5rem,4vw,3rem)] pb-[clamp(3.5rem,8vw,6rem)]">
        <div className="mx-auto flex max-w-[74rem] flex-col items-center px-6 text-center">
          <h2 className="titre text-[clamp(2.3rem,4.8vw,3.8rem)]">{title}</h2>
          <p className="story-say entra mt-4 max-w-[46rem] text-[clamp(1.15rem,1.7vw,1.4rem)] leading-snug text-balance">{lead}</p>
          <ul className="mt-9 grid w-full gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-5">
            {boxes.map((box) => (
              <li key={box.mark} className="story-then entra flex flex-col items-center rounded-[1.75rem] bg-pagina px-6 py-9 lg:py-11">
                <FactMark id={box.mark} />
                <h3 className="mt-5 text-[0.85rem] font-bold tracking-[0.08em] uppercase opacity-85">{box.title}</h3>
                <p className="titre mt-3 flex min-h-[2.4rem] items-center text-[clamp(1.7rem,2.3vw,2.1rem)] normal-case">{box.value}</p>
                <p className="mt-3 max-w-[15rem] text-[1rem] leading-snug opacity-80">{box.detail}</p>
              </li>
            ))}
          </ul>
          <div className="story-then entra mt-9 lg:mt-12">
            <Magnetique>
              <a className="boton" href={href} target="_blank" rel="noopener noreferrer">
                {button}
              </a>
            </Magnetique>
          </div>
        </div>
      </div>
      {/* the hill ends as it began, in a soft line */}
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="relative -mt-px block h-[clamp(1.75rem,4vw,3.5rem)] w-full" fill={SAND} aria-hidden="true">
        <path d="M0 0 L 1440 0 L 1440 18 C 1160 50 860 60 600 52 C 380 46 170 34 0 12 Z" />
      </svg>
    </section>
  );
}
