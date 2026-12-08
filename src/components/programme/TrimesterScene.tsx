"use client";

import { ThreeSteps, type PictureScene } from "../scene/ThreeSteps";
import { Parte } from "./Parte";
import { aparecerPanza, crecerPanza, respirarPanza } from "./panza";
import { PanzaQueCrece } from "./PanzaQueCrece";

export type TextosTrimesterScene = {
  /** the title in two parts: the second is written by hand */
  titulo: [string, string];
  /** one line under the title */
  intro: string;
  // el ordinal va en superíndice, como se escribe en cada idioma (1er, 1st, 1.er)
  trimestre: string;
  /** the labels of the frame's two texts: what changes in the body, how the practice adapts */
  cuerpo: string;
  practica: string;
  trimestres: { n: string; sufijo: string; mois: string; cuerpo: string; practica: string }[];
  trimestresAria: string;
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
 * adapts, with the pregnant woman whose belly grows as the page scrolls. It is on the prenatal page, where Sofia
 * asked for it in place of the plain trimester list (2026-12-01); it was the Home's second scene as well until
 * 2026-12-08, when it left the Home for being told here. The texts are ours and provisional: she will send hers
 */
export function TrimesterScene({ id, t }: { id: string; t: TextosTrimesterScene }) {
  const name = (tri: TextosTrimesterScene["trimestres"][number]) => <Trimestre n={tri.n} sufijo={tri.sufijo} palabra={t.trimestre} />;
  return (
    <ThreeSteps
      id={id}
      title={t.titulo}
      intro={<p>{t.intro}</p>}
      stepsLabel={t.trimestresAria}
      steps={t.trimestres.map((tri) => ({
        key: tri.n,
        name: name(tri),
        sub: tri.mois,
        spoken: `${tri.mois.toLowerCase()}. ${t.cuerpo}. ${tri.cuerpo} ${t.practica}. ${tri.practica}`,
      }))}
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
    </ThreeSteps>
  );
}
