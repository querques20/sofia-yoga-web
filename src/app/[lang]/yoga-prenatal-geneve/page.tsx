import type { Metadata } from "next";
import { Fragment } from "react";
import { IconoWhatsApp } from "@/components/Iconos";
import { Magnetique } from "@/components/Magnetique";
import { AConfirmer } from "@/components/pagina/AConfirmer";
import { EnteteDePage, Mano } from "@/components/pagina/EnteteDePage";
import { Embarazada } from "@/components/ilustraciones/Embarazada";
import { IlustracionQueRespira } from "@/components/pagina/IlustracionQueRespira";
import { Questions } from "@/components/pagina/Questions";
import { Souligne } from "@/components/pagina/Souligne";
import { ComeHome, type FactBox } from "@/components/scene/ComeHome";
import { GardenScene } from "@/components/scene/GardenScene";
import { SidePlants } from "@/components/scene/SidePlants";
import { LeafCurtain } from "@/components/scene/LeafCurtain";
import { ReasonMark } from "@/components/scene/ReasonMark";
import { StoryArrival } from "@/components/scene/StoryArrival";
import { WhatItBrings, type TextosWhatItBrings } from "@/components/scene/WhatItBrings";
import { StoryStop } from "@/components/scene/StoryStop";
import { TrimesterScene, type TextosTrimesterScene } from "@/components/programme/TrimesterScene";
import { enlaceWhatsApp, MENSAJES } from "@/lib/contacto";
import { idiomaActual, interfaz } from "@/lib/idioma-actual";
import type { Idioma } from "@/lib/idiomas";
import { metadatos } from "@/lib/metadatos";
import { PREGUNTAS_PRENATAL } from "@/contenido/preguntas";
import { DatosEstructurados } from "@/components/pagina/DatosEstructurados";
import { PreviewClass, type TextosPreviewClass } from "@/components/home/PreviewClass";
import { preguntasFrecuentes, servicio } from "@/lib/datos-estructurados";

// los textos de la página en cada idioma (EN y ES, borrador para revisión nativa). Contenido de salud: se
// traduce sin sumar ni suavizar nada, y con cada cautela
const fr = {
  meta: {
    title: "Yoga prénatal à Genève",
    description:
      "Cours de yoga prénatal à Genève avec Sofia Costa, formée en yoga pré et postnatal. Avec l’accord de ta sage-femme ou de ta gynécologue.",
  },
  servicio: { nombre: "Yoga prénatal à Genève", tipo: "Yoga prénatal" },
  fil: "Yoga prénatal",
  titulo: (
    <>
      Yoga <Mano last>prénatal</Mano>
      <br />à Genève
    </>
  ),
  whatsapp: "Écrire sur WhatsApp",
  ilustracion: "Une femme enceinte de profil, les yeux fermés, une main posée sur le ventre",
  pourQui: {
    titulo: "C’est pour moi ?",
    destacado: "Si tu es enceinte et que tu as envie de bouger, oui.",
  },
  // what the three boxes say: words the page already had (her answer to «I have never done yoga», the
  // trimesters' intro and first trimester), put as reasons to come (owner, 2026-12-04)
  reasons: [
    {
      id: "asyouare",
      texto: (
        <>
          Viens <Souligne>comme tu es</Souligne> :)
        </>
      ),
      detalle: "Nul besoin d’être fort.e ou souple.",
    },
    {
      id: "adapts",
      texto: (
        <>
          Chaque grossesse est <Souligne>différente</Souligne>.
        </>
      ),
      detalle: "La pratique s’adapte, trimestre par trimestre.",
    },
    {
      id: "gentle",
      texto: (
        <>
          Une pratique <Souligne>douce</Souligne> suffit.
        </>
      ),
      detalle: "Même les jours difficiles.",
    },
  ],
  // the class stop says what the home says of its class preview; the video is Sofia's to send
  cours: {
    titulo: "Aperçu d’un cours",
    foto: "Un groupe assis en cercle dans une salle lumineuse",
    boton: "Réserver mon premier cours",
  } satisfies TextosPreviewClass,
  // what the practice brings, in five short lines (WhatItBrings). Ours and provisional until Sofia reads them:
  // what a mother feels and does, and what she has said of her exercises. Nothing that would need a source
  aporta: {
    titulo: "Ce que la pratique t’apporte",
    items: [
      { id: "breath", titulo: "Le souffle", texto: "Respirer avec ton corps qui change." },
      { id: "back", titulo: "Le dos", texto: "Délier le dos, qui porte de plus en plus." },
      { id: "strength", titulo: "La force", texto: "Garder des appuis stables, en douceur." },
      { id: "calm", titulo: "Le calme", texto: "Ralentir et relâcher, le temps d’un cours." },
      { id: "you", titulo: "Un moment pour toi", texto: "Un temps pour toi et ton bébé." },
    ],
  } satisfies TextosWhatItBrings,
  // the scene that tells the three trimesters as the page scrolls (TrimesterScene). Our lines, shortened from
  // the list that was here; provisional until Sofia sends hers. No «according to the recommendations»: her word
  escena: {
    titulo: ["Ton corps, trimestre par", "trimestre"],
    intro: "Chaque grossesse est différente. Voici ce qui change souvent, et comment la pratique s’adapte.",
    trimestre: "trimestre",
    cuerpo: "Ton corps",
    practica: "La pratique",
    trimestres: [
      {
        n: "1",
        sufijo: "er",
        mois: "Mois 1 à 3",
        cuerpo: "Les nausées et la grande fatigue sont fréquentes.",
        practica: "Les jours difficiles, une pratique douce suffit. Et on évite la chaleur : pas de yoga chaud.",
      },
      {
        n: "2",
        sufijo: "e",
        mois: "Mois 4 à 6",
        cuerpo: "Le ventre s’arrondit et déplace le centre de gravité vers l’avant. Les ligaments deviennent souvent plus souples.",
        practica: "L’équilibre change : on ne force pas les étirements et on évite les exercices allongée sur le dos.",
      },
      {
        n: "3",
        sufijo: "e",
        mois: "Mois 7 à 9",
        cuerpo: "Le ventre prend de la place.",
        practica: "On adapte les postures, on garde des appuis stables et on continue à respirer pendant l’effort.",
      },
    ],
    trimestresAria: "Les trois trimestres",
  } satisfies TextosTrimesterScene,
  // lo que sabemos del curso; lo demás lo tiene que confirmar Sofía
  infos: {
    // one line under the title: her sentence, cut to its first half and its ask (owner, 2026-12-04)
    lead: "Le lieu, l’horaire et le tarif arrivent bientôt. En attendant, écris-moi.",
    // four boxes of one shape: a name, what is known in large, one small line. What she has not confirmed shows
    // the pill; «from which week» and the payment come back as boxes' lines when she gives them
    boxes: [
      { mark: "where", title: "Où", value: "À Genève", detail: <>Le lieu est <AConfirmer /></> },
      { mark: "when", title: "Quand", value: <AConfirmer />, detail: "Le jour, l’horaire et la durée" },
      { mark: "price", title: "Tarif", value: <AConfirmer />, detail: "Les cours ne sont pas remboursés par l’assurance complémentaire." },
      { mark: "who", title: "Avec qui", value: "Sofia Costa", detail: "Professeure de yoga, formée en yoga pré et postnatal. En français." },
    ] satisfies FactBox[],
  },
};

const TEXTOS: Record<Idioma, typeof fr> = {
  fr,
  en: {
    meta: {
      title: "Prenatal yoga in Geneva",
      description:
        "Prenatal yoga classes in Geneva with Sofia Costa, trained in pre- and postnatal yoga. With the approval of your midwife or gynaecologist.",
    },
    servicio: { nombre: "Prenatal yoga in Geneva", tipo: "Prenatal yoga" },
    fil: "Prenatal yoga",
    titulo: (
      <>
        <Mano>Prenatal</Mano> yoga
        <br />
        in Geneva
      </>
    ),
    whatsapp: "Write on WhatsApp",
    ilustracion: "A pregnant woman in profile, her eyes closed, one hand resting on her belly",
    pourQui: {
      titulo: "Is it for me?",
      destacado: "If you’re pregnant and feel like moving, yes.",
    },
    // what the three boxes say: words the page already had (her answer to «I have never done yoga», the
    // trimesters' intro and first trimester), put as reasons to come (owner, 2026-12-04)
    reasons: [
      {
        id: "asyouare",
        texto: (
          <>
            Come <Souligne>as you are</Souligne> :)
          </>
        ),
        detalle: "You don’t need to be strong or flexible.",
      },
      {
        id: "adapts",
        texto: (
          <>
            Every pregnancy is <Souligne>different</Souligne>.
          </>
        ),
        detalle: "The practice adapts, trimester by trimester.",
      },
      {
        id: "gentle",
        texto: (
          <>
            A <Souligne>gentle</Souligne> practice is enough.
          </>
        ),
        detalle: "Even on difficult days.",
      },
    ],
    // the class stop says what the home says of its class preview; the video is Sofia's to send
    cours: {
      titulo: "Preview a class",
      foto: "A group sitting in a circle in a bright room",
      boton: "Book my first class",
    },
    // what the practice brings, in five short lines (WhatItBrings). Ours and provisional until Sofia reads them:
    // what a mother feels and does, and what she has said of her exercises. Nothing that would need a source
    aporta: {
      titulo: "What the practice brings you",
      items: [
        { id: "breath", titulo: "Breath", texto: "Breathing with a body that is changing." },
        { id: "back", titulo: "Your back", texto: "Easing a back that carries more and more." },
        { id: "strength", titulo: "Strength", texto: "Keeping steady support, gently." },
        { id: "calm", titulo: "Calm", texto: "Slowing down and letting go, for one class." },
        { id: "you", titulo: "A moment for you", texto: "Time for you and your baby." },
      ],
    },
    // the scene that tells the three trimesters as the page scrolls (TrimesterScene). Our lines, shortened from
    // the list that was here; provisional until Sofia sends hers. No «according to the recommendations»: her word
    escena: {
      titulo: ["Your body, trimester by", "trimester"],
      intro: "Every pregnancy is different. Here is what often changes, and how the practice adapts.",
      trimestre: "trimester",
      cuerpo: "Your body",
      practica: "The practice",
      trimestres: [
        {
          n: "1",
          sufijo: "st",
          mois: "Months 1 to 3",
          cuerpo: "Nausea and heavy tiredness are common.",
          practica: "On difficult days, a gentle practice is enough. And we avoid heat: no hot yoga.",
        },
        {
          n: "2",
          sufijo: "nd",
          mois: "Months 4 to 6",
          cuerpo: "Your belly rounds out and shifts your centre of gravity forwards. Ligaments often become more supple.",
          practica: "Your balance changes: we don’t force the stretches and we avoid exercises lying on your back.",
        },
        {
          n: "3",
          sufijo: "rd",
          mois: "Months 7 to 9",
          cuerpo: "Your belly takes up more room.",
          practica: "We adapt the postures, keep stable support points and keep breathing through the effort.",
        },
      ],
      trimestresAria: "The three trimesters",
    },
    infos: {
      // one line under the title: her sentence, cut to its first half and its ask (owner, 2026-12-04)
      lead: "The venue, time and price are coming soon. In the meantime, write to me.",
      // four boxes of one shape: a name, what is known in large, one small line. What she has not confirmed shows
      // the pill; «from which week» and the payment come back as boxes' lines when she gives them
      boxes: [
        { mark: "where", title: "Where", value: "In Geneva", detail: <>The venue is <AConfirmer /></> },
        { mark: "when", title: "When", value: <AConfirmer />, detail: "The day, time and duration" },
        { mark: "price", title: "Price", value: <AConfirmer />, detail: "The classes are not reimbursed by supplementary health insurance." },
        { mark: "who", title: "With whom", value: "Sofia Costa", detail: "Yoga teacher, trained in pre- and postnatal yoga. In French." },
      ],
    },
  },
  es: {
    meta: {
      title: "Yoga prenatal en Ginebra",
      description:
        "Clases de yoga prenatal en Ginebra con Sofia Costa, formada en yoga pre y posnatal. Con la aprobación de tu matrona o de tu ginecóloga.",
    },
    servicio: { nombre: "Yoga prenatal en Ginebra", tipo: "Yoga prenatal" },
    fil: "Yoga prenatal",
    titulo: (
      <>
        Yoga <Mano last>prenatal</Mano>
        <br />
        en Ginebra
      </>
    ),
    whatsapp: "Escribir por WhatsApp",
    ilustracion: "Una mujer embarazada de perfil, con los ojos cerrados y una mano sobre el vientre",
    pourQui: {
      titulo: "¿Es para mí?",
      destacado: "Si estás embarazada y tienes ganas de moverte, sí.",
    },
    // what the three boxes say: words the page already had (her answer to «I have never done yoga», the
    // trimesters' intro and first trimester), put as reasons to come (owner, 2026-12-04)
    reasons: [
      {
        id: "asyouare",
        texto: (
          <>
            Ven <Souligne>como estés</Souligne> :)
          </>
        ),
        detalle: "No hace falta ser fuerte ni flexible.",
      },
      {
        id: "adapts",
        texto: (
          <>
            Cada embarazo es <Souligne>diferente</Souligne>.
          </>
        ),
        detalle: "La práctica se adapta, trimestre a trimestre.",
      },
      {
        id: "gentle",
        texto: (
          <>
            Basta con una práctica <Souligne>suave</Souligne>.
          </>
        ),
        detalle: "También los días difíciles.",
      },
    ],
    // the class stop says what the home says of its class preview; the video is Sofia's to send
    cours: {
      titulo: "Mira una clase",
      foto: "Un grupo sentado en círculo en una sala luminosa",
      boton: "Reservar mi primera clase",
    },
    // what the practice brings, in five short lines (WhatItBrings). Ours and provisional until Sofia reads them:
    // what a mother feels and does, and what she has said of her exercises. Nothing that would need a source
    aporta: {
      titulo: "Lo que te aporta la práctica",
      items: [
        { id: "breath", titulo: "La respiración", texto: "Respirar con un cuerpo que cambia." },
        { id: "back", titulo: "La espalda", texto: "Soltar la espalda, que carga cada vez más." },
        { id: "strength", titulo: "La fuerza", texto: "Mantener apoyos estables, con suavidad." },
        { id: "calm", titulo: "La calma", texto: "Bajar el ritmo y soltar, durante una clase." },
        { id: "you", titulo: "Un momento para ti", texto: "Un tiempo para ti y tu bebé." },
      ],
    },
    // the scene that tells the three trimesters as the page scrolls (TrimesterScene). Our lines, shortened from
    // the list that was here; provisional until Sofia sends hers. No «according to the recommendations»: her word
    escena: {
      titulo: ["Tu cuerpo, trimestre a", "trimestre"],
      intro: "Cada embarazo es diferente. Esto es lo que suele cambiar, y cómo se adapta la práctica.",
      trimestre: "trimestre",
      cuerpo: "Tu cuerpo",
      practica: "La práctica",
      trimestres: [
        {
          n: "1",
          sufijo: "er",
          mois: "Meses 1 a 3",
          cuerpo: "Las náuseas y el mucho cansancio son frecuentes.",
          practica: "Los días difíciles, basta con una práctica suave. Y se evita el calor: nada de yoga caliente.",
        },
        {
          n: "2",
          sufijo: "º",
          mois: "Meses 4 a 6",
          cuerpo: "El vientre se redondea y desplaza el centro de gravedad hacia adelante. Los ligamentos suelen volverse más flexibles.",
          practica: "El equilibrio cambia: no se fuerzan los estiramientos y se evitan los ejercicios acostada boca arriba.",
        },
        {
          n: "3",
          sufijo: "er",
          mois: "Meses 7 a 9",
          cuerpo: "El vientre ocupa más espacio.",
          practica: "Se adaptan las posturas, se mantienen apoyos estables y se sigue respirando durante el esfuerzo.",
        },
      ],
      trimestresAria: "Los tres trimestres",
    },
    infos: {
      // one line under the title: her sentence, cut to its first half and its ask (owner, 2026-12-04)
      lead: "El lugar, el horario y la tarifa llegarán pronto. Mientras tanto, escríbeme.",
      // four boxes of one shape: a name, what is known in large, one small line. What she has not confirmed shows
      // the pill; «from which week» and the payment come back as boxes' lines when she gives them
      boxes: [
        { mark: "where", title: "Dónde", value: "En Ginebra", detail: <>El lugar está <AConfirmer /></> },
        { mark: "when", title: "Cuándo", value: <AConfirmer />, detail: "El día, el horario y la duración" },
        { mark: "price", title: "Tarifa", value: <AConfirmer />, detail: "Las clases no las reembolsa el seguro complementario." },
        { mark: "who", title: "Con quién", value: "Sofia Costa", detail: "Profesora de yoga, formada en yoga pre y posnatal. En francés." },
      ],
    },
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await idiomaActual();
  return metadatos(idioma, "/yoga-prenatal-geneve", TEXTOS[idioma].meta);
}

export default async function YogaPrenatal() {
  const idioma = await idiomaActual();
  const t = TEXTOS[idioma];
  const ui = await interfaz();
  return (
    <main>
      <DatosEstructurados
        datos={[
          servicio(idioma, { nombre: t.servicio.nombre, tipo: t.servicio.tipo, ruta: "/yoga-prenatal-geneve", descripcion: t.meta.description }),
          preguntasFrecuentes(idioma, PREGUNTAS_PRENATAL[idioma]),
        ]}
      />
      {/* the opening waits while the leaves rise over it: the two share this box, which is what lets it go */}
      <div className="relative">
        <EnteteDePage
          fil={t.fil}
          titulo={t.titulo}
          acciones={
            <Magnetique>
              <a className="boton" href={enlaceWhatsApp(MENSAJES[idioma].prenatal)} target="_blank" rel="noopener noreferrer">
                {t.whatsapp}
              </a>
            </Magnetique>
          }
          scene={
            <GardenScene>
              <IlustracionQueRespira viewBox="0 0 400 520" etiqueta={t.ilustracion} className="h-full w-full" torso="180 300">
                <Embarazada />
              </IlustracionQueRespira>
            </GardenScene>
          }
        />
        <LeafCurtain />
      </div>

      <StoryArrival>
        <StoryStop id="pour-qui">
          {/* the question and its yes, between the garden's plants: they stand behind the outer hills, low enough
              for their feet to be hidden where the hill's shoulder falls */}
          <div className="relative w-full">
            <h2 className="titre text-[clamp(2.3rem,4.8vw,3.8rem)]">{t.pourQui.titulo}</h2>
            <p className="story-say entra mx-auto mt-5 max-w-[30rem] text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.25] text-balance">{t.pourQui.destacado}</p>
            <SidePlants className="story-plants entra absolute -bottom-[6.2rem] left-0 w-[clamp(9rem,17vw,15rem)] max-lg:hidden" />
            <SidePlants className="story-plants entra absolute right-0 -bottom-[6.2rem] w-[clamp(9rem,17vw,15rem)] -scale-x-100 max-lg:hidden" />
          </div>
          {/* three reasons to come, each in its box, side by side and of one weight. The boxes are hills, round on
              top, and come up one after another: it is what tells this stop from the postnatal one, whose boxes
              hang from a washing line (owner, 2026-12-04: alike, but each with something of its own) */}
          <ul className="relative mt-10 grid w-full gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-6">
            {t.reasons.map((reason) => (
              <li key={reason.id} className="story-then entra flex flex-col items-center rounded-t-[50%_4.5rem] rounded-b-[1.75rem] bg-salvia-clara px-7 pt-14 pb-10 lg:pt-[4.5rem] lg:pb-14">
                <ReasonMark id={reason.id} />
                <p className="mt-5 max-w-[19rem] text-[1.25rem] leading-snug font-medium">{reason.texto}</p>
                <p className="mt-2 max-w-[19rem] text-[1rem] leading-relaxed opacity-75">{reason.detalle}</p>
              </li>
            ))}
          </ul>
          <div className="story-then entra mt-10 flex flex-col items-center lg:mt-14">
            <Magnetique>
              <a className="boton" href={enlaceWhatsApp(MENSAJES[idioma].prenatal)} target="_blank" rel="noopener noreferrer">
                <IconoWhatsApp className="h-5 w-5" />
                {ui.escribirWhatsApp}
              </a>
            </Magnetique>
          </div>
        </StoryStop>
      </StoryArrival>

      {/* a look at a class, as the home shows it: the wide frame, with this page's question on its button. On a
          computer the page holds on it, then the trimesters' card rises over it (globals.css): the card's
          section must come right after it */}
      <div className="preview-hold">
        <PreviewClass id="cours" t={t.cours} mensaje="prenatal" detail="flowers" />
      </div>
      <TrimesterScene id="trimestres" t={t.escena} />
      {/* the page's own information: what she says before a first class */}
      <StoryArrival>
        <WhatItBrings id="apports" t={t.aporta} kind="stem" />
      </StoryArrival>
      {/* the end of the day at the house: the practical facts in four boxes, and the ask */}
      <StoryArrival>
        <ComeHome
          id="infos"
          title={ui.infosPratiques}
          lead={t.infos.lead}
          boxes={t.infos.boxes}
          button={ui.preguntarWhatsApp}
          href={enlaceWhatsApp(MENSAJES[idioma].prenatal)}
        />
      </StoryArrival>
      <StoryArrival>
        <Questions preguntas={PREGUNTAS_PRENATAL[idioma]} garden />
      </StoryArrival>
    </main>
  );
}
