"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { Pregunta } from "@/contenido/preguntas";
import { ScrollTrigger } from "@/lib/gsap";
import { rutaEn } from "@/lib/idiomas";
import { useInterfaz } from "@/lib/useInterfaz";
import { useRuta } from "@/lib/useRuta";
import { Bloom } from "../scene/Bloom";
import { Meadow } from "../scene/Meadow";

type Props = {
  preguntas: Pregunta[];
  /** on a page told as a garden (prenatal): centred, each question in its box, a flower at each side of the title
   *  and a floor of the garden's plants under the list, on the footer. It arrives as a stop of `StoryArrival`, which must hold it */
  garden?: boolean;
};

// el más se vuelve menos: la rayita vertical gira hasta quedar acostada sobre la otra
function MasMenos({ abierto }: { abierto: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0 text-violeta" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">
      <path d="M5 12.4 C 9 11.6 15 12.6 19 11.8" />
      <path
        d="M12.2 5 C 11.6 9 12.6 15 11.8 19"
        className={`origin-center transition-transform duration-500 ease-souple motion-reduce:transition-none ${abierto ? "rotate-90" : ""}`}
      />
    </svg>
  );
}

/** las preguntas frecuentes de la página: se abre una por vez y la respuesta se despliega con su altura justa */
export function Questions({ preguntas, garden = false }: Props) {
  const t = useInterfaz();
  const { idioma } = useRuta();
  const [abierta, setAbierta] = useState<number | null>(null);
  const base = useId();

  const items = preguntas.map((p, i) => {
    const abierto = abierta === i;
    const idBoton = `${base}-pregunta-${i}`;
    const idRespuesta = `${base}-respuesta-${i}`;
    return (
      <li key={p.pregunta} className={garden ? "story-then entra rounded-[1.75rem] bg-salvia-clara" : "border-t border-verde/20 last:border-b"}>
        <h3>
          <button
            id={idBoton}
            type="button"
            aria-expanded={abierto}
            aria-controls={idRespuesta}
            onClick={() => setAbierta(abierto ? null : i)}
            className={
              garden
                ? "grid w-full grid-cols-[1.75rem_minmax(0,1fr)_1.75rem] items-center gap-3 rounded-[1.75rem] px-5 py-5 text-center text-[1.15rem] leading-snug font-bold text-balance lg:px-8 lg:py-6 lg:text-[1.25rem]"
                : "flex w-full items-center justify-between gap-6 py-5 text-left text-[1.18rem] font-bold leading-snug lg:py-6 lg:text-[1.3rem]"
            }
          >
            {/* as wide as the mark, so the question stands in the middle of its box */}
            {garden && <span aria-hidden="true" />}
            <span>{p.pregunta}</span>
            <MasMenos abierto={abierto} />
          </button>
        </h3>
        {/* la altura pasa de 0 a la del texto con la grilla; al terminar se vuelven a medir las escenas de abajo */}
        <div
          id={idRespuesta}
          role="region"
          aria-labelledby={idBoton}
          inert={!abierto}
          onTransitionEnd={(e) => {
            if (e.target === e.currentTarget) ScrollTrigger.refresh();
          }}
          className={`grid transition-[grid-template-rows] duration-500 ease-souple motion-reduce:transition-none ${abierto ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        >
          <div className="overflow-hidden">
            <div className={garden ? "mx-auto max-w-[36rem] px-6 pb-7 text-left text-[1.08rem] leading-relaxed text-balance lg:text-center" : "max-w-[40rem] pb-6 text-[1.1rem] leading-relaxed"}>
              {p.respuesta}
            </div>
          </div>
        </div>
      </li>
    );
  });

  // si la duda no está en la lista, la salida queda a mano
  const ask = (
    <>
      {t.sinRespuesta}{" "}
      <Link className="enlace font-bold" href={rutaEn(idioma, "/contact")}>
        {t.escribime}
      </Link>
    </>
  );

  if (garden) {
    return (
      <section id="questions" data-stop className="relative overflow-x-clip pt-[clamp(3rem,7vw,5rem)] pb-[clamp(7rem,12vw,10rem)]">
        <div className="mx-auto flex max-w-[74rem] flex-col items-center px-6 text-center">
          <div className="flex items-center justify-center gap-[clamp(0.75rem,2vw,1.5rem)]">
            <span className="story-plants entra relative h-10 w-10 shrink-0 max-sm:hidden">
              <Bloom className="story-grow inset-0 h-full w-full" />
            </span>
            <h2 className="titre text-[clamp(2.3rem,4.8vw,3.8rem)]">{t.preguntasFrecuentes}</h2>
            <span className="story-plants entra relative h-10 w-10 shrink-0 max-sm:hidden">
              <Bloom className="story-grow inset-0 h-full w-full" />
            </span>
          </div>
          <p className="story-then entra mt-4 text-[clamp(1.15rem,1.7vw,1.4rem)] leading-snug">{ask}</p>
          <ul className="mt-9 grid w-full max-w-[46rem] gap-3 lg:mt-12">{items}</ul>
        </div>
        {/* the floor the page ends on: its feet go behind the footer's rounded top */}
        <Meadow className="story-plants entra absolute -bottom-6 left-1/2 w-full min-w-[64rem] -translate-x-1/2" />
      </section>
    );
  }

  return (
    <section id="questions" className="py-[clamp(4rem,10vw,7rem)]">
      <div className="contenedor grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="titre text-[clamp(2.4rem,5.6vw,4.4rem)]">{t.preguntasFrecuentes}</h2>
          <p className="mt-5 max-w-[20rem] text-[1.05rem] leading-relaxed">{ask}</p>
        </div>
        <ul className="lg:col-span-8">{items}</ul>
      </div>
    </section>
  );
}
