import { Posparto } from "@/components/ilustraciones/Posparto";
import { IconoWhatsApp } from "@/components/Iconos";
import { Magnetique } from "@/components/Magnetique";
import { PreviewClass, type TextosPreviewClass } from "@/components/home/PreviewClass";
import { AConfirmer } from "@/components/pagina/AConfirmer";
import { EnteteDePage, Mano } from "@/components/pagina/EnteteDePage";
import { IlustracionQueRespira } from "@/components/pagina/IlustracionQueRespira";
import { Questions } from "@/components/pagina/Questions";
import { Souligne } from "@/components/pagina/Souligne";
import { ComeHome, type FactBox } from "@/components/scene/ComeHome";
import { GardenScene } from "@/components/scene/GardenScene";
import { LeafCurtain } from "@/components/scene/LeafCurtain";
import { ReasonMark } from "@/components/scene/ReasonMark";
import { StoryArrival } from "@/components/scene/StoryArrival";
import { WhatItBrings, type TextosWhatItBrings } from "@/components/scene/WhatItBrings";
import { StorySwap } from "@/components/scene/StorySwap";
import { IntensityScene, type TextosIntensityScene } from "@/components/post-partum/IntensityScene";
import { enlaceWhatsApp, MENSAJES } from "@/lib/contacto";
import { idiomaActual, interfaz } from "@/lib/idioma-actual";
import type { Idioma } from "@/lib/idiomas";
import { metadatos } from "@/lib/metadatos";
import { PREGUNTAS_POST_PARTUM } from "@/contenido/preguntas";
import { DatosEstructurados } from "@/components/pagina/DatosEstructurados";
import { preguntasFrecuentes, servicio } from "@/lib/datos-estructurados";

// los textos de la página en cada idioma (EN y ES, borrador para revisión nativa). El posparto todavía tiene
// casi todo por confirmar: desde cuándo, si se viene con el bebé, dónde y cuánto.
// Los reperes salen del seguro básico suizo (OPAS, en Fedlex; y el folleto del periné de los HUG) y del periné
// y la diástasis con datos verificados (HUG, Cochrane, Sperstad 2016, Gluppe 2021, Beamish 2025, NHS); las
// señales de alarma, de la guía de vuelta al ejercicio posparto (Goom, Donnelly y Brockwell 2019) y de los HUG
const fr = {
  meta: {
    title: "Yoga post-partum à Genève",
    description:
      "Yoga post-partum et postnatal à Genève avec Sofia Costa : une reprise progressive, après la rééducation du périnée avec une physio.",
  },
  // el tipo de servicio del JSON-LD y el asunto del mail (el nombre del servicio es el título de la página)
  tipo: "Yoga post-partum",
  fil: "Post-partum",
  titulo: (
    <>
      Yoga <Mano last>post-partum</Mano>
      <br />à Genève
    </>
  ),
  whatsapp: "Écrire sur WhatsApp",
  ilustracion: "Une jeune maman de profil, les yeux fermés, qui serre contre elle son bébé emmailloté",
  // as on the prenatal page: one line and four boxes of one shape. The classes start in 2027 (owner, 2026-12-04:
  // the practical info says so); the date, the place and the price show the pill until Sofia gives them
  infos: {
    lead: "Les cours de yoga postnatal commencent en 2027. En attendant, écris-moi.",
    boxes: [
      { mark: "where", title: "Où", value: "À Genève", detail: <>Le lieu est <AConfirmer /></> },
      { mark: "when", title: "Quand", value: "En 2027", detail: <>La date de début est <AConfirmer /></> },
      { mark: "price", title: "Tarif", value: <AConfirmer />, detail: "Les cours ne sont pas remboursés par l’assurance complémentaire." },
      { mark: "who", title: "Avec qui", value: "Sofia Costa", detail: "Professeure de yoga, formée en yoga pré et postnatal. En français." },
    ] satisfies FactBox[],
  },
  // «Is it for me?» and «When to resume?» are one stop that changes with the scroll (owner, 2026-12-04): three
  // reasons, then the three steps in their order. The reasons re-cut her own lines (her answers to «I have never
  // done yoga» and «how long after the birth», the intensity's intro), the second one leading to the «when»;
  // the steps keep their short names and first lines, and lose the second ones, which quoted a source
  pourQui: {
    titulo: "C’est pour moi ?",
    destacado: "Si tu as accouché et que tu as envie de bouger à nouveau, oui.",
    reasons: [
      { id: "asyouare", texto: <>Viens <Souligne>comme tu es</Souligne> :)</>, detalle: "Nul besoin d’être fort.e ou souple." },
      { id: "gentle", texto: <>Chaque récupération est <Souligne>différente</Souligne>.</>, detalle: "Il n’y a pas de délai unique." },
      { id: "adapts", texto: <>On reprend <Souligne>en douceur</Souligne>.</>, detalle: "L’intensité monte petit à petit." },
    ],
  },
  quand: {
    titulo: "Quand reprendre ?",
    destacado: "Après ces trois étapes, dans cet ordre.",
    pasos: [
      { titulo: "Le contrôle", idea: <>
          Entre la 6<sup>e</sup> et la 10<sup>e</sup> semaine après la naissance.
        </> },
      { titulo: "Le périnée", idea: "La rééducation, avec une physio. Le yoga ne la remplace pas." },
      { titulo: "Le mouvement", idea: "Avec l’accord de ta sage-femme ou de ta gynécologue." },
    ],
  },
  // the look at a class, as on the prenatal page (owner, 2026-12-04: it goes in though the class has not started).
  // The button writes to her and does not say «book»: there is no postnatal class to book before 2027
  cours: {
    titulo: "Aperçu d’un cours",
    foto: "Un groupe assis en cercle dans une salle lumineuse",
    boton: "Écrire sur WhatsApp",
  } satisfies TextosPreviewClass,
  // the card that tells the months after the birth in three periods (IntensityScene), in Sofia's own order: the
  // first is before her class. Ours and provisional: plain words, no figure, nothing that needs a source
  intensite: {
    titulo: ["Ton corps, après la", "naissance"],
    intro: "Chaque récupération a son rythme. Voici ce qui se passe souvent, et ce que la pratique t’apporte à chaque moment.",
    etapasAria: "Les trois moments",
    cuerpo: "Ton corps",
    energia: "Ton énergie",
    practica: "La pratique",
    intensidad: "L’intensité",
    etapas: [
      { nombre: "Les premières semaines", cuerpo: "Ton corps récupère de la grossesse et de la naissance.", energia: "Les nuits sont courtes : la fatigue est là.", practica: "Pas encore de cours : du repos, de la marche, puis le contrôle et la rééducation du périnée.", intensidad: "Repos et marche." },
      { nombre: "Après la rééducation", cuerpo: "Le périnée et le ventre retrouvent peu à peu leur tonus.", energia: "Les appuis reviennent, même si certains jours restent lourds.", practica: "On respire, on retrouve le périnée et on délie le dos, qui porte ton bébé.", intensidad: "Tout en douceur." },
      { nombre: "Les mois suivants", cuerpo: "Tu te sens plus solide.", energia: "L’envie de bouger davantage revient.", practica: "Des postures debout et des enchaînements plus toniques, pour retrouver ta force.", intensidad: "Un peu plus, puis plus exigeant." },
    ],
  } satisfies TextosIntensityScene,
  // what the practice brings, in five short lines (WhatItBrings). Ours and provisional until Sofia reads them:
  // what a mother feels and does, and what she has said of her exercises. Nothing that would need a source
  aporta: {
    titulo: "Ce que la pratique t’apporte",
    items: [
      { id: "floor", titulo: "Le périnée", texto: "Retrouver mobilité, stabilité et force." },
      { id: "back", titulo: "Le dos", texto: "Délier le dos, qui porte ton bébé." },
      { id: "strength", titulo: "La force", texto: "Reprendre des forces, petit à petit." },
      { id: "calm", titulo: "Le calme", texto: "Respirer, ralentir, relâcher." },
      { id: "you", titulo: "Un moment pour toi", texto: "Un temps rien que pour toi." },
    ],
  } satisfies TextosWhatItBrings,
};

const TEXTOS: Record<Idioma, typeof fr> = {
  fr,
  en: {
    meta: {
      title: "Postnatal yoga in Geneva",
      description:
        "Postnatal yoga in Geneva with Sofia Costa: a gradual return to movement, after pelvic floor rehab with a physio.",
    },
    tipo: "Postnatal yoga",
    fil: "Postnatal",
    titulo: (
      <>
        <Mano>Postnatal</Mano> yoga
        <br />
        in Geneva
      </>
    ),
    whatsapp: "Message me on WhatsApp",
    ilustracion: "A young mum in profile, eyes closed, holding her swaddled baby close",
    // as on the prenatal page: one line and four boxes of one shape. The classes start in 2027 (owner, 2026-12-04:
    // the practical info says so); the date, the place and the price show the pill until Sofia gives them
    infos: {
      lead: "Postnatal yoga classes start in 2027. In the meantime, write to me.",
      boxes: [
        { mark: "where", title: "Where", value: "In Geneva", detail: <>The venue is <AConfirmer /></> },
        { mark: "when", title: "When", value: "In 2027", detail: <>The start date is <AConfirmer /></> },
        { mark: "price", title: "Price", value: <AConfirmer />, detail: "The classes are not reimbursed by supplementary health insurance." },
        { mark: "who", title: "With whom", value: "Sofia Costa", detail: "Yoga teacher, trained in pre- and postnatal yoga. In French." },
      ],
    },
    // «Is it for me?» and «When to resume?» are one stop that changes with the scroll (owner, 2026-12-04): three
    // reasons, then the three steps in their order. The reasons re-cut her own lines (her answers to «I have never
    // done yoga» and «how long after the birth», the intensity's intro), the second one leading to the «when»;
    // the steps keep their short names and first lines, and lose the second ones, which quoted a source
    pourQui: {
      titulo: "Is it for me?",
      destacado: "If you’ve had your baby and feel like moving again, yes.",
      reasons: [
        { id: "asyouare", texto: <>Come <Souligne>as you are</Souligne> :)</>, detalle: "No need to be strong or flexible." },
        { id: "gentle", texto: <>Every recovery is <Souligne>different</Souligne>.</>, detalle: "There’s no single timeframe." },
        { id: "adapts", texto: <>We ease back in <Souligne>gently</Souligne>.</>, detalle: "The intensity builds little by little." },
      ],
    },
    quand: {
      titulo: "When to resume?",
      destacado: "After these three steps, in this order.",
      pasos: [
        { titulo: "The check-up", idea: <>
            Between the 6<sup>th</sup> and 10<sup>th</sup> week after the birth.
          </> },
        { titulo: "Pelvic floor", idea: "Rehab with a physio. Yoga doesn’t replace it." },
        { titulo: "Movement", idea: "With the go-ahead from your midwife or gynaecologist." },
      ],
    },
    // the look at a class, as on the prenatal page (owner, 2026-12-04: it goes in though the class has not started).
    // The button writes to her and does not say «book»: there is no postnatal class to book before 2027
    cours: {
      titulo: "Preview a class",
      foto: "A group sitting in a circle in a bright room",
      boton: "Message me on WhatsApp",
    },
    // the card that tells the months after the birth in three periods (IntensityScene), in Sofia's own order: the
    // first is before her class. Ours and provisional: plain words, no figure, nothing that needs a source
    intensite: {
      titulo: ["Your body, after the", "birth"],
      intro: "Every recovery has its own pace. Here is what often happens, and what the practice brings you at each moment.",
      etapasAria: "The three moments",
      cuerpo: "Your body",
      energia: "Your energy",
      practica: "The practice",
      intensidad: "The intensity",
      etapas: [
        { nombre: "The first weeks", cuerpo: "Your body is recovering from the pregnancy and the birth.", energia: "The nights are short: tiredness is there.", practica: "No class yet: rest, walking, then your check-up and pelvic floor rehab.", intensidad: "Rest and walking." },
        { nombre: "After the rehab", cuerpo: "Your pelvic floor and belly slowly find their tone again.", energia: "Your footing comes back, even if some days stay heavy.", practica: "We breathe, find the pelvic floor again and loosen the back, which carries your baby.", intensidad: "Nice and gentle." },
        { nombre: "The following months", cuerpo: "You feel steadier.", energia: "The wish to move more comes back.", practica: "Standing poses and livelier sequences, to find your strength again.", intensidad: "A little more, then more demanding." },
      ],
    },
    // what the practice brings, in five short lines (WhatItBrings). Ours and provisional until Sofia reads them:
    // what a mother feels and does, and what she has said of her exercises. Nothing that would need a source
    aporta: {
      titulo: "What the practice brings you",
      items: [
        { id: "floor", titulo: "Pelvic floor", texto: "Regaining mobility, stability and strength." },
        { id: "back", titulo: "Your back", texto: "Easing the back that carries your baby." },
        { id: "strength", titulo: "Strength", texto: "Getting your strength back, bit by bit." },
        { id: "calm", titulo: "Calm", texto: "Breathing, slowing down, letting go." },
        { id: "you", titulo: "A moment for you", texto: "Time that is just for you." },
      ],
    },
  },
  es: {
    meta: {
      title: "Yoga posparto en Ginebra",
      description:
        "Yoga posparto en Ginebra con Sofia Costa: una vuelta progresiva al movimiento, después de la reeducación del suelo pélvico con una fisioterapeuta.",
    },
    tipo: "Yoga posparto",
    fil: "Posparto",
    titulo: (
      <>
        Yoga <Mano last>posparto</Mano>
        <br />
        en Ginebra
      </>
    ),
    whatsapp: "Escribir por WhatsApp",
    ilustracion: "Una joven mamá de perfil, con los ojos cerrados, que abraza contra sí a su bebé envuelto en una mantita",
    // as on the prenatal page: one line and four boxes of one shape. The classes start in 2027 (owner, 2026-12-04:
    // the practical info says so); the date, the place and the price show the pill until Sofia gives them
    infos: {
      lead: "Las clases de yoga posnatal empiezan en 2027. Mientras tanto, escríbeme.",
      boxes: [
        { mark: "where", title: "Dónde", value: "En Ginebra", detail: <>El lugar está <AConfirmer /></> },
        { mark: "when", title: "Cuándo", value: "En 2027", detail: <>La fecha de inicio está <AConfirmer /></> },
        { mark: "price", title: "Tarifa", value: <AConfirmer />, detail: "Las clases no las reembolsa el seguro complementario." },
        { mark: "who", title: "Con quién", value: "Sofia Costa", detail: "Profesora de yoga, formada en yoga pre y posnatal. En francés." },
      ],
    },
    // «Is it for me?» and «When to resume?» are one stop that changes with the scroll (owner, 2026-12-04): three
    // reasons, then the three steps in their order. The reasons re-cut her own lines (her answers to «I have never
    // done yoga» and «how long after the birth», the intensity's intro), the second one leading to the «when»;
    // the steps keep their short names and first lines, and lose the second ones, which quoted a source
    pourQui: {
      titulo: "¿Es para mí?",
      destacado: "Si ya diste a luz y tienes ganas de volver a moverte, sí.",
      reasons: [
        { id: "asyouare", texto: <>Ven <Souligne>como estés</Souligne> :)</>, detalle: "No hace falta ser fuerte ni flexible." },
        { id: "gentle", texto: <>Cada recuperación es <Souligne>diferente</Souligne>.</>, detalle: "No hay un plazo único." },
        { id: "adapts", texto: <>Retomamos <Souligne>con suavidad</Souligne>.</>, detalle: "La intensidad va subiendo poco a poco." },
      ],
    },
    quand: {
      titulo: "¿Cuándo retomar?",
      destacado: "Después de estas tres etapas, en este orden.",
      pasos: [
        { titulo: "El control", idea: <>
            Entre la 6.<sup>ª</sup> y la 10.<sup>ª</sup> semana después del parto.
          </> },
        { titulo: "El suelo pélvico", idea: "La reeducación, con una fisioterapeuta. El yoga no la sustituye." },
        { titulo: "El movimiento", idea: "Con el visto bueno de tu matrona o de tu ginecóloga." },
      ],
    },
    // the look at a class, as on the prenatal page (owner, 2026-12-04: it goes in though the class has not started).
    // The button writes to her and does not say «book»: there is no postnatal class to book before 2027
    cours: {
      titulo: "Mira una clase",
      foto: "Un grupo sentado en círculo en una sala luminosa",
      boton: "Escribir por WhatsApp",
    },
    // the card that tells the months after the birth in three periods (IntensityScene), in Sofia's own order: the
    // first is before her class. Ours and provisional: plain words, no figure, nothing that needs a source
    intensite: {
      titulo: ["Tu cuerpo, después del", "parto"],
      intro: "Cada recuperación tiene su ritmo. Esto es lo que suele pasar, y lo que la práctica te aporta en cada momento.",
      etapasAria: "Los tres momentos",
      cuerpo: "Tu cuerpo",
      energia: "Tu energía",
      practica: "La práctica",
      intensidad: "La intensidad",
      etapas: [
        { nombre: "Las primeras semanas", cuerpo: "Tu cuerpo se recupera del embarazo y del parto.", energia: "Las noches son cortas: el cansancio está ahí.", practica: "Todavía sin clases: descanso, caminar, y luego la revisión y la reeducación del suelo pélvico.", intensidad: "Descanso y caminar." },
        { nombre: "Después de la reeducación", cuerpo: "El suelo pélvico y el vientre recuperan poco a poco su tono.", energia: "Los apoyos vuelven, aunque algunos días sigan pesando.", practica: "Respiramos, reencontramos el suelo pélvico y soltamos la espalda, que carga a tu bebé.", intensidad: "Con suavidad." },
        { nombre: "Los meses siguientes", cuerpo: "Te sientes más firme.", energia: "Vuelven las ganas de moverte más.", practica: "Posturas de pie y secuencias más tónicas, para recuperar tu fuerza.", intensidad: "Un poco más, y luego más exigente." },
      ],
    },
    // what the practice brings, in five short lines (WhatItBrings). Ours and provisional until Sofia reads them:
    // what a mother feels and does, and what she has said of her exercises. Nothing that would need a source
    aporta: {
      titulo: "Lo que te aporta la práctica",
      items: [
        { id: "floor", titulo: "El suelo pélvico", texto: "Recuperar movilidad, estabilidad y fuerza." },
        { id: "back", titulo: "La espalda", texto: "Soltar la espalda, que carga a tu bebé." },
        { id: "strength", titulo: "La fuerza", texto: "Recuperar fuerzas, poco a poco." },
        { id: "calm", titulo: "La calma", texto: "Respirar, bajar el ritmo, soltar." },
        { id: "you", titulo: "Un momento para ti", texto: "Un tiempo solo para ti." },
      ],
    },
  },
};

export async function generateMetadata() {
  const idioma = await idiomaActual();
  return metadatos(idioma, "/yoga-post-partum-geneve", TEXTOS[idioma].meta);
}

export default async function YogaPostPartum() {
  const idioma = await idiomaActual();
  const t = TEXTOS[idioma];
  const ui = await interfaz();
  return (
    <main>
      <DatosEstructurados datos={[servicio(idioma, { nombre: t.meta.title, tipo: t.tipo, ruta: "/yoga-post-partum-geneve", descripcion: t.meta.description }), preguntasFrecuentes(idioma, PREGUNTAS_POST_PARTUM[idioma])]} />
      {/* the opening waits while the leaves rise over it: the two share this box, which is what lets it go */}
      <div className="relative">
        <EnteteDePage
          fil={t.fil}
          titulo={t.titulo}
          acciones={
            <Magnetique>
              <a className="boton" href={enlaceWhatsApp(MENSAJES[idioma].postPartum)} target="_blank" rel="noopener noreferrer">
                {t.whatsapp}
              </a>
            </Magnetique>
          }
          scene={
            <GardenScene babyClothes>
              <IlustracionQueRespira viewBox="0 0 400 520" etiqueta={t.ilustracion} className="h-full w-full">
                <Posparto />
              </IlustracionQueRespira>
            </GardenScene>
          }
        />
        <LeafCurtain />
      </div>
      {/* is it for me, then when: the same boxes hold three reasons, then the three steps in their order */}
      <StoryArrival>
        <StorySwap
          id="quand"
          faces={[
            {
              title: t.pourQui.titulo,
              say: t.pourQui.destacado,
              items: t.pourQui.reasons.map((reason) => ({ key: reason.id, mark: <ReasonMark id={reason.id} />, lead: reason.texto, detail: reason.detalle })),
            },
            {
              title: t.quand.titulo,
              say: t.quand.destacado,
              ordered: true,
              items: t.quand.pasos.map((paso, i) => ({
                key: paso.titulo,
                mark: (
                  <span className="mano flex h-14 w-14 items-center justify-center rounded-full bg-pagina text-[2.1rem] leading-none" aria-hidden="true">
                    {i + 1}
                  </span>
                ),
                lead: paso.titulo,
                detail: paso.idea,
              })),
            },
          ]}
        >
          <div className="story-then entra mt-[clamp(1.75rem,5svh,3.5rem)] flex flex-col items-center">
            <Magnetique>
              <a className="boton" href={enlaceWhatsApp(MENSAJES[idioma].postPartum)} target="_blank" rel="noopener noreferrer">
                <IconoWhatsApp className="h-5 w-5" />
                {ui.escribirWhatsApp}
              </a>
            </Magnetique>
          </div>
        </StorySwap>
      </StoryArrival>
      {/* the page holds on the look at a class, then the intensity's card rises over it, as on the prenatal page */}
      <div className="preview-hold">
        <PreviewClass id="cours" t={t.cours} mensaje="postPartum" detail="flowers" />
      </div>
      <IntensityScene id="intensite" t={t.intensite} />
      {/* the page's own information: pelvic floor and diastasis, what her exercises can and cannot do */}
      <StoryArrival>
        <WhatItBrings id="apports" t={t.aporta} kind="line" />
      </StoryArrival>
      {/* the end of the day at the house: the practical facts in four boxes, and the ask */}
      <StoryArrival>
        <ComeHome id="infos" title={ui.infosPratiques} lead={t.infos.lead} boxes={t.infos.boxes} button={ui.preguntarWhatsApp} href={enlaceWhatsApp(MENSAJES[idioma].postPartum)} />
      </StoryArrival>
      <StoryArrival>
        <Questions preguntas={PREGUNTAS_POST_PARTUM[idioma]} garden />
      </StoryArrival>
    </main>
  );
}
