"use client";

import { ThreeSteps, type PictureScene } from "../scene/ThreeSteps";
import { Parte } from "./Parte";
import { aparecerPanza, crecerPanza, respirarPanza } from "./panza";
import { PanzaQueCrece } from "./PanzaQueCrece";

export type TextosTrimesterScene = {
  /** the title in two parts: the second is written by hand */
  titulo: [string, string];
  intro: [string, string];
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
 * «Ton corps, trimestre par trimestre», on the prenatal page: what often changes in the body in each trimester
 * and how the practice adapts, with the pregnant woman whose belly grows as the page scrolls. It was the Home's
 * second scene; Sofia asked for it here, in place of the page's plain trimester list (2026-12-01). The texts
 * are ours and provisional: she will send hers
 */
export function TrimesterScene({ id, t }: { id: string; t: TextosTrimesterScene }) {
  const name = (tri: TextosTrimesterScene["trimestres"][number]) => <Trimestre n={tri.n} sufijo={tri.sufijo} palabra={t.trimestre} />;
  return (
    <ThreeSteps
      id={id}
      title={t.titulo}
      intro={t.intro.map((parrafo) => (
        <p key={parrafo}>{parrafo}</p>
      ))}
      stepsLabel={t.trimestresAria}
      steps={t.trimestres.map((tri) => ({
        key: tri.n,
        name: name(tri),
        sub: tri.mois,
        spoken: `${tri.mois.toLowerCase()}. ${t.cuerpo}. ${tri.cuerpo} ${t.practica}. ${tri.practica}`,
      }))}
      leaves={false}
      animatePicture={animateBelly}
    >
      <div className="flex flex-col justify-end gap-3 pb-2 lg:gap-[clamp(0.75rem,2svh,1.25rem)]">
        <Parte clase="forma-yang" color="var(--color-salvia)" etiqueta={t.cuerpo} pila="pila-cuerpo" lineas={t.trimestres.map((tri) => ({ cual: name(tri), texto: tri.cuerpo }))} />
        <Parte clase="forma-yin" color="var(--color-celeste)" etiqueta={t.practica} pila="pila-practica" lineas={t.trimestres.map((tri) => ({ cual: name(tri), texto: tri.practica }))} />
      </div>
      <div className="min-h-0 w-[min(32vw,10.5rem)] lg:w-[min(17vw,15.5rem)]">
        <PanzaQueCrece />
      </div>
    </ThreeSteps>
  );
}
