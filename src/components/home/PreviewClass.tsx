import Image from "next/image";
import { enlaceWhatsApp, MENSAJES, type Tema } from "@/lib/contacto";
import { idiomaActual } from "@/lib/idioma-actual";
import { Magnetique } from "../Magnetique";
import { Bloom } from "../scene/Bloom";
import { Frond } from "../scene/Frond";
import { PreviewArrival } from "./PreviewArrival";

export type TextosPreviewClass = {
  titulo: string;
  /** what the photo standing in for the video shows */
  foto: string;
  /** the button beside the title: booking is by message, so it opens WhatsApp with the question written */
  boton: string;
};

/**
 * A look at a class before writing to her, laid out as on lottiemurphy.com
 * (docs/research/2026-11-24-testimonials-and-closing.md): a wide frame across the page and, under it, the title
 * on the left and the button on the right, in line with the frame's edges (the line under the title went on
 * 2026-12-04, the owner's word), and a small drawing on two corners of the frame. Sofia has
 * not given a video yet, so the frame holds a placeholder photo (README § photos), large enough for a wide
 * screen. The play mark is a drawing, not a button: there is nothing to play, and nothing on the frame says so
 * (the owner's word, 2026-11-24). When her video arrives it takes the frame, with a still of it as its poster.
 * On a computer the whole of it fits one screen (the frame takes the room the text leaves), and it is the
 * cover the closing band rises over: it stops there for a moment, then the band comes up (Closing, globals.css).
 * The prenatal page shows it too, under «Is it for me?», with its own question written and her flowers where
 * the home has leaves, and holds on it for half a screen (owner, 2026-12-04; globals.css). It comes in with the
 * scroll: the frame opens as it rises (PreviewArrival)
 */
/** a few leaves growing into the frame from one of its corners: `turn` is the way they point, 0 being up. Turned,
 * their boxes reach past the screen's edge: the section clips them sideways, or the page would scroll that way */
function Leaves({ className, turn }: { className: string; turn: number }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute h-0 w-0 ${className}`}>
      <svg viewBox="0 0 120 160" className="absolute bottom-0 left-1/2 w-14 origin-bottom -translate-x-1/2 lg:w-24" fill="#C5D2BF" style={{ rotate: `${turn}deg` }}>
        <Frond kind="broad" />
      </svg>
      <svg viewBox="0 0 120 160" className="absolute bottom-0 left-1/2 w-12 origin-bottom -translate-x-1/2 text-[#A9BCA1] lg:w-20" fill="#A9BCA1" style={{ rotate: `${turn - 30}deg` }}>
        <Frond kind="sprig" />
      </svg>
      <svg viewBox="0 0 120 160" className="absolute bottom-0 left-1/2 w-10 origin-bottom -translate-x-1/2 text-[#8CA688] lg:w-16" fill="#8CA688" style={{ rotate: `${turn + 32}deg` }}>
        <Frond kind="sprig" />
      </svg>
    </div>
  );
}

type Props = {
  t: TextosPreviewClass;
  /** the section's anchor: «apercu» on the home, the page's own where another page shows it */
  id?: string;
  /** which written question the button opens WhatsApp with */
  mensaje?: Tema;
  /** what is drawn on two corners of the frame: leaves on the home, Sofia's flowers on the prenatal page */
  detail: "leaves" | "flowers";
};

export async function PreviewClass({ t, id = "apercu", mensaje = "cours", detail }: Props) {
  const idioma = await idiomaActual();
  return (
    <section id={id} data-cover className="flex flex-col overflow-x-clip px-3 pb-[clamp(4.5rem,11vw,8.5rem)] lg:min-h-svh lg:px-6 lg:pt-6 lg:pb-9">
      <PreviewArrival className="flex flex-1 flex-col">
        {/* on a phone the frame is upright and the photo lies wide: it is cut to nearly twice the screen's width */}
        <div data-frame className="relative lg:flex lg:flex-1 lg:flex-col">
          <div className="relative aspect-[4/5] max-h-[82svh] w-full overflow-hidden rounded-[2rem] bg-arena sm:aspect-video lg:aspect-auto lg:max-h-none lg:min-h-[18rem] lg:flex-1 lg:rounded-[2.75rem]">
            <Image src="/inicio/apercu-cours-yoga-geneve.jpg" alt={t.foto} fill sizes="(min-width: 40rem) 100vw, 190vw" className="object-cover" />
            <span className="absolute inset-0 bg-verde/25" aria-hidden="true" />
            <span className="absolute top-1/2 left-1/2 grid h-[clamp(4.5rem,9vw,7rem)] w-[clamp(4.5rem,9vw,7rem)] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-pagina/90" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="ml-[6%] h-[38%] w-[38%] fill-verde">
                <path d="M6 3.5v17L20.5 12z" />
              </svg>
            </span>
          </div>
          {detail === "leaves" && (
            <>
              <Leaves className="top-1 right-1 lg:top-2 lg:right-2" turn={-135} />
              <Leaves className="bottom-1 left-1 lg:bottom-2 lg:left-2" turn={45} />
            </>
          )}
          {detail === "flowers" && (
            <>
              <Bloom className="-top-3 -left-1 w-12 lg:-top-3 lg:-left-3 lg:w-16" />
              <Bloom className="-top-2 left-10 w-7 lg:-top-2 lg:left-14 lg:w-10" />
              <Bloom className="top-8 -left-2 w-8 lg:top-12 lg:-left-4 lg:w-11" />
              <Bloom className="-right-1 -bottom-2 w-12 lg:-right-3 lg:-bottom-2 lg:w-16" />
              <Bloom className="right-10 -bottom-1 w-7 lg:right-14 lg:-bottom-1 lg:w-10" />
              <Bloom className="-right-2 bottom-9 w-8 lg:-right-4 lg:bottom-14 lg:w-11" />
            </>
          )}
        </div>
        <div className="mt-[clamp(1.25rem,2.5vw,1.75rem)] flex flex-wrap items-center justify-between gap-x-10 gap-y-6 px-2 lg:px-0">
          <div>
            <h2 data-rise className="titre text-[clamp(2.4rem,4.6vw,3.6rem)]">
              {t.titulo}
            </h2>
          </div>
          <div data-rise>
            <Magnetique>
              <a className="boton" href={enlaceWhatsApp(MENSAJES[idioma][mensaje])} target="_blank" rel="noopener noreferrer">
                {t.boton}
              </a>
            </Magnetique>
          </div>
        </div>
      </PreviewArrival>
    </section>
  );
}
