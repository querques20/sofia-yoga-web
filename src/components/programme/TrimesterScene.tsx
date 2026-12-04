"use client";

import Link from "next/link";
import { rutaEn } from "@/lib/idiomas";
import { useRuta } from "@/lib/useRuta";
import { ThreeSteps, type PictureScene } from "../scene/ThreeSteps";
import { Parte } from "./Parte";
import { aparecerPanza, crecerPanza, respirarPanza } from "./panza";
import { PanzaQueCrece } from "./PanzaQueCrece";

export type TextosTrimesterScene = {
  /** the title in two parts: the second is written by hand */
  titulo: [string, string];
  /** one line under the title */
  intro: string;
  /** the link to the prenatal page, at the end of the intro: for the Home, not for that page itself */
  masInfo?: string;
  // el ordinal va en superíndice, como se escribe en cada idioma (1er, 1st, 1.er)
  trimestre: string;
  /** the labels of the frame's two texts: what changes in the body, how the practice adapts */
  cuerpo: string;
  practica: string;
  trimestres: { n: string; sufijo: string; mois: string; cuerpo: string; practica: string }[];
  trimestresAria: string;
  /** why moving is good, said once the three trimesters are told */
  porque?: string;
};

function Trimestre({ n, sufijo, palabra }: { n: string; sufijo: string; palabra: string }) {
  return (
    <>
      {n}
      <sup className="sufijo">{sufijo}</sup> {palabra}
    </>
  );
}

// the pregnant woman: she comes in when the frame shows, her belly grows with each trimester and she breathes
// with the site
function animateBelly({ timeline, q, changes, frame }: PictureScene) {
  const backToTheStart = crecerPanza(timeline, q, changes, 0.8);
  aparecerPanza(q, frame);
  const stopBreathing = respirarPanza(q, frame);
  return () => {
    stopBreathing();
    backToTheStart();
  };
}

/**
 * «Ton corps, trimestre par trimestre»: what often changes in the body in each trimester and how the practice
 * adapts, with the pregnant woman whose belly grows as the page scrolls. It is the Home's second scene, where
 * it leaves as a dome (`leaves`) and links to the prenatal page, and it is on the prenatal page, where Sofia
 * asked for it in place of the plain trimester list (2026-12-01). The texts are ours and provisional: she will
 * send hers
 */
export function TrimesterScene({ id, t, leaves = false }: { id: string; t: TextosTrimesterScene; leaves?: boolean }) {
  const { idioma } = useRuta();
  const name = (tri: TextosTrimesterScene["trimestres"][number]) => <Trimestre n={tri.n} sufijo={tri.sufijo} palabra={t.trimestre} />;
  return (
    <ThreeSteps
      id={id}
      title={t.titulo}
      intro={
        <p>
          {t.intro}
          {/* a link in the sentence and not a button: the card is as tall as the screen and has no room for a
              row of its own */}
          {t.masInfo && (
            <>
              {" "}
              <Link className="enlace font-bold whitespace-nowrap text-pagina" href={rutaEn(idioma, "/yoga-prenatal-geneve")}>
                {t.masInfo}
              </Link>
            </>
          )}
        </p>
      }
      stepsLabel={t.trimestresAria}
      steps={t.trimestres.map((tri) => ({
        key: tri.n,
        name: name(tri),
        sub: tri.mois,
        spoken: `${tri.mois.toLowerCase()}. ${t.cuerpo}. ${tri.cuerpo} ${t.practica}. ${tri.practica}`,
      }))}
      leaves={leaves}
      animatePicture={animateBelly}
    >
      {/* on a computer the two texts stand at her sides, on the card, and she stands in the pale frame between */}
      <div className="flex flex-col justify-end gap-3 pb-2 lg:contents">
        <Parte
          className="lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:min-h-[clamp(13rem,34svh,18rem)] lg:w-[clamp(15rem,23vw,21rem)] lg:justify-center lg:justify-self-end lg:text-pagina"
          clase="forma-yang"
          color="var(--color-salvia)"
          etiqueta={t.cuerpo}
          pila="pila-cuerpo"
          lineas={t.trimestres.map((tri) => ({ cual: name(tri), texto: tri.cuerpo }))}
        />
        <Parte
          className="lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:min-h-[clamp(13rem,34svh,18rem)] lg:w-[clamp(15rem,23vw,21rem)] lg:justify-center lg:justify-self-start lg:text-pagina"
          clase="forma-yin"
          color="var(--color-celeste)"
          etiqueta={t.practica}
          pila="pila-practica"
          lineas={t.trimestres.map((tri) => ({ cual: name(tri), texto: tri.practica }))}
        />
      </div>
      <div className="min-h-0 w-[min(32vw,10.5rem)] lg:col-start-2 lg:row-start-2 lg:mt-[clamp(0.25rem,1.2svh,0.75rem)] lg:mb-[clamp(1rem,3svh,1.75rem)] lg:h-[min(40svh,24rem)] lg:w-[min(22svh,13.2rem)] lg:justify-self-center">
        <PanzaQueCrece />
      </div>
      {t.porque && (
        <p className="marco-porque col-span-2 border-t border-verde/20 pt-2.5 text-[0.95rem] leading-snug lg:col-span-3 lg:row-start-3 lg:mx-auto lg:mt-[clamp(0.75rem,2.4svh,1.5rem)] lg:max-w-[54rem] lg:border-0 lg:pt-0 lg:text-center lg:text-[clamp(0.9rem,min(2.2svh,1.3vw),1.1rem)] lg:text-pagina/85">
          {t.porque}
        </p>
      )}
    </ThreeSteps>
  );
}
