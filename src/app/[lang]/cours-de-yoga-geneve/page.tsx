import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Breathing } from "@/components/cours/Breathing";
import { Doors, type TextosDoors } from "@/components/cours/Doors";
import { Figure } from "@/components/cours/Figure";
import { Flow } from "@/components/cours/Flow";
import type { OutfitId } from "@/components/cours/outfits";
import type { PoseId } from "@/components/cours/poses";
import { SunSalutation } from "@/components/cours/SunSalutation";
import { Tree } from "@/components/cours/Tree";
import { PreviewClass, type TextosPreviewClass } from "@/components/home/PreviewClass";
import { IconoWhatsApp } from "@/components/Iconos";
import { Guerrier } from "@/components/ilustraciones/Guerrier";
import { Magnetique } from "@/components/Magnetique";
import { AConfirmer } from "@/components/pagina/AConfirmer";
import { DatosEstructurados } from "@/components/pagina/DatosEstructurados";
import { EnteteDePage, Mano } from "@/components/pagina/EnteteDePage";
import { IlustracionQueRespira } from "@/components/pagina/IlustracionQueRespira";
import { Questions } from "@/components/pagina/Questions";
import { Souligne } from "@/components/pagina/Souligne";
import { ComeHome, type FactBox } from "@/components/scene/ComeHome";
import { GardenScene } from "@/components/scene/GardenScene";
import { LeafCurtain } from "@/components/scene/LeafCurtain";
import { SidePlants } from "@/components/scene/SidePlants";
import { StoryArrival } from "@/components/scene/StoryArrival";
import { StoryStop } from "@/components/scene/StoryStop";
import { WhatItBrings, type TextosWhatItBrings } from "@/components/scene/WhatItBrings";
import { PREGUNTAS_COURS } from "@/contenido/preguntas";
import { enlaceWhatsApp, MENSAJES } from "@/lib/contacto";
import { preguntasFrecuentes, servicio } from "@/lib/datos-estructurados";
import { idiomaActual, interfaz } from "@/lib/idioma-actual";
import type { Idioma } from "@/lib/idiomas";
import { metadatos } from "@/lib/metadatos";

/** one way of taking the class, told as a stop: the title, a sentence, three facts in boxes */
type TextosFormat = { titulo: string; frase: ReactNode; facts: { title: string; value: ReactNode; detail: ReactNode }[] };

// the round the group's figures go through, standing poses only: side by side, each one a pose behind the one
// before, they read as a class where each goes at her own pace
const CLASS_FLOW: PoseId[] = ["warrior", "armsUp", "tree", "mountain"];
// and who they are: three people, each in her own clothes (Facundo, 2026-12-08)
const CLASS: OutfitId[] = ["sky", "sofia", "earth"];

// the page's texts in each language (EN and ES are drafts for a native speaker's review). Places, days, times
// and prices are not known yet (Contexto maestro § 6): they show the «à confirmer» pill. Her sentences on what
// she teaches come from her audios of 2026-09-30, put into French: she reviews them
const fr = {
  meta: {
    title: "Cours de yoga à Genève",
    description:
      "Cours de vinyasa, yoga flow et yoga dynamique à Genève avec Sofia Costa. En groupe, en privé ou au parc. Nul besoin d’être fort.e ou souple.",
  },
  // the kind of service Google reads
  tipo: "Cours de yoga : vinyasa, yoga flow et yoga dynamique",
  fil: "Cours",
  titulo: (
    <>
      Cours de yoga <Mano last>dynamique</Mano>
      <br />à Genève
    </>
  ),
  whatsapp: "Écrire sur WhatsApp",
  etiqueta: "Une femme dans la posture du guerrier II sur un tapis de yoga, les bras tendus, le regard vers la main avant",
  doors: {
    titulo: "Trois façons de pratiquer",
    frase: (
      <>
        Le même yoga, de trois <Souligne>façons</Souligne>.
      </>
    ),
    doors: [
      { id: "groupe", titulo: "En groupe", texto: "Le cours collectif, pour pratiquer avec d’autres.", ver: "Voir le cours en groupe" },
      { id: "parc", titulo: "Au parc", texto: "Le yoga en plein air, à la belle saison.", ver: "Voir le yoga au parc" },
      { id: "prive", titulo: "En privé", texto: "Un cours rien que pour toi.", ver: "Voir les cours privés" },
    ],
    // she gives classes to a company in Geneva (Contexto maestro); whether it is a service of its own is to confirm
    entreprise: { texto: "Tu es une entreprise ? Je donne aussi des cours de yoga en entreprise.", enlace: "Écris-moi pour en parler" },
  } satisfies TextosDoors,
  enseigne: {
    titulo: "Ce que j’enseigne",
    frase: "Une pratique dynamique, différente et joyeuse, pour te concentrer sur ton corps et surtout bouger en conscience.",
    detalle: "Le plus important, c’est de t’amuser et d’y prendre du plaisir. Le résultat physique n’est qu’une conséquence.",
    // the two words beside the figure going round its sun salutation, and what the figure is for a screen reader
    inspire: "inspire",
    expire: "expire",
    figura: "Une petite silhouette qui enchaîne une salutation au soleil au rythme de la respiration",
    // what each style is, in one line (general definitions; the dynamic yoga's is hers)
    estilos: [
      { nombre: "Vinyasa", texto: "Les postures s’enchaînent de façon fluide, et chaque mouvement suit la respiration." },
      { nombre: "Yoga flow", texto: "Un nom souvent donné au vinyasa : on passe d’une posture à l’autre sans s’arrêter, au rythme du souffle." },
      { nombre: "Yoga dynamique", texto: "Un yoga en mouvement, plus tonique, pour te concentrer sur ton corps et bouger en conscience." },
    ],
  },
  groupe: {
    titulo: "En groupe",
    frase: (
      <>
        Pratiquer avec d’autres, chacun.e à <Souligne>son rythme</Souligne>.
      </>
    ),
    facts: [
      { title: "Niveau", value: "Tous niveaux", detail: "Nul besoin d’être fort.e ou souple." },
      { title: "Où et quand", value: <AConfirmer />, detail: "Les lieux, les jours et les horaires arrivent bientôt." },
      { title: "Langue", value: "Français", detail: "Avec Sofia Costa." },
    ],
  } satisfies TextosFormat,
  groupeBoton: "Demander où et quand",
  parc: {
    titulo: "Au parc",
    frase: (
      <>
        À la belle saison, le yoga <Souligne>en plein air</Souligne>.
      </>
    ),
    facts: [
      { title: "Saison", value: <AConfirmer />, detail: "Quand le temps le permet." },
      { title: "Lieux", value: <AConfirmer />, detail: "Les parcs où l’on se retrouve." },
      { title: "Réservation", value: "Par message", detail: "Écris-moi, je te dis où et quand." },
    ],
  } satisfies TextosFormat,
  parcEnlace: "Me prévenir de la prochaine date",
  // the class stop says what the home says of its class preview; the video is Sofia's to send
  cours: {
    titulo: "Aperçu d’un cours",
    foto: "Un groupe en mouvement dans une salle lumineuse",
    boton: "Réserver mon premier cours",
  } satisfies TextosPreviewClass,
  // what the practice brings, in five short lines (WhatItBrings), each with a figure in a pose that draws itself
  // as the stop arrives. Ours and provisional until Sofia reads them: what she says of her practice, and nothing
  // that would need a source. The last one is her own word: fun first
  aporta: {
    titulo: "Ce que la pratique t’apporte",
    items: [
      { id: "breath", pose: "seated", titulo: "Le souffle", texto: "Chaque mouvement suit ta respiration." },
      { id: "strength", pose: "warrior", titulo: "La force", texto: "Des appuis stables, qui tiennent dans l’effort." },
      { id: "back", pose: "cobra", titulo: "Le dos", texto: "Un dos qui se délie et se redresse." },
      { id: "calm", pose: "child", titulo: "Le calme", texto: "La tête se vide, le temps d’un cours." },
      { id: "you", pose: "star", titulo: "Du plaisir", texto: "Bouger, transpirer un peu, et surtout s’amuser." },
    ],
  } satisfies TextosWhatItBrings,
  infos: {
    lead: "Les lieux, les horaires et les tarifs arrivent bientôt. En attendant, écris-moi.",
    boxes: [
      { mark: "where", title: "Où", value: <AConfirmer />, detail: "Les lieux des cours" },
      { mark: "when", title: "Quand", value: <AConfirmer />, detail: "Les jours, les horaires et la durée" },
      { mark: "price", title: "Tarif", value: <AConfirmer />, detail: "Les cours ne sont pas remboursés par l’assurance complémentaire." },
      { mark: "who", title: "Avec qui", value: "Sofia Costa", detail: "Professeure de yoga formée en Inde et en Suisse. En français." },
    ] satisfies FactBox[],
  },
};

const TEXTOS: Record<Idioma, typeof fr> = {
  fr,
  en: {
    meta: {
      title: "Yoga classes in Geneva",
      description:
        "Vinyasa, yoga flow and dynamic yoga classes in Geneva with Sofia Costa. In a group, one-to-one or in the park. No need to be strong or flexible.",
    },
    tipo: "Yoga classes: vinyasa, yoga flow and dynamic yoga",
    fil: "Classes",
    titulo: (
      <>
        <Mano>Dynamic</Mano> yoga classes
        <br />
        in Geneva
      </>
    ),
    whatsapp: "Message me on WhatsApp",
    etiqueta: "A woman in warrior II pose on a yoga mat, arms outstretched, gazing towards her front hand",
    doors: {
      titulo: "Three ways to practise",
      frase: (
        <>
          The same yoga, three <Souligne>ways</Souligne>.
        </>
      ),
      doors: [
        { id: "groupe", titulo: "In a group", texto: "The group class, to practise with others.", ver: "See the group class" },
        { id: "parc", titulo: "In the park", texto: "Yoga in the open air, in the warm months.", ver: "See yoga in the park" },
        { id: "prive", titulo: "One-to-one", texto: "A class just for you.", ver: "See private classes" },
      ],
      entreprise: { texto: "Are you a company? I also teach yoga in the workplace.", enlace: "Write to me about it" },
    },
    enseigne: {
      titulo: "What I teach",
      frase: "A dynamic, different and joyful practice, to focus on your body and above all move with awareness.",
      detalle: "The most important thing is to have fun and enjoy it. The physical result is only a consequence.",
      inspire: "breathe in",
      expire: "breathe out",
      figura: "A small figure flowing through a sun salutation at the pace of the breath",
      estilos: [
        { nombre: "Vinyasa", texto: "The postures flow into one another smoothly, and every movement follows the breath." },
        { nombre: "Yoga flow", texto: "A name often given to vinyasa: you move from one posture to the next without stopping, in time with your breath." },
        { nombre: "Dynamic yoga", texto: "Yoga in motion, more invigorating, so you can focus on your body and move with awareness." },
      ],
    },
    groupe: {
      titulo: "In a group",
      frase: (
        <>
          Practising with others, each at <Souligne>their own pace</Souligne>.
        </>
      ),
      facts: [
        { title: "Level", value: "All levels", detail: "No need to be strong or flexible." },
        { title: "Where and when", value: <AConfirmer />, detail: "Locations, days and times are coming soon." },
        { title: "Language", value: "French", detail: "With Sofia Costa." },
      ],
    },
    groupeBoton: "Ask where and when",
    parc: {
      titulo: "In the park",
      frase: (
        <>
          In the warm months, yoga <Souligne>in the open air</Souligne>.
        </>
      ),
      facts: [
        { title: "Season", value: <AConfirmer />, detail: "Whenever the weather allows." },
        { title: "Locations", value: <AConfirmer />, detail: "The parks where we meet." },
        { title: "Booking", value: "By message", detail: "Write to me and I’ll tell you where and when." },
      ],
    },
    parcEnlace: "Tell me about the next date",
    cours: {
      titulo: "A look at a class",
      foto: "A group moving in a bright room",
      boton: "Book my first class",
    },
    aporta: {
      titulo: "What the practice brings you",
      items: [
        { id: "breath", pose: "seated", titulo: "Breath", texto: "Every movement follows your breath." },
        { id: "strength", pose: "warrior", titulo: "Strength", texto: "Steady support that holds through the effort." },
        { id: "back", pose: "cobra", titulo: "Your back", texto: "A back that loosens and straightens." },
        { id: "calm", pose: "child", titulo: "Calm", texto: "Your head empties, for the length of a class." },
        { id: "you", pose: "star", titulo: "Enjoyment", texto: "Moving, sweating a little, and above all having fun." },
      ],
    },
    infos: {
      lead: "Locations, times and prices are coming soon. In the meantime, write to me.",
      boxes: [
        { mark: "where", title: "Where", value: <AConfirmer />, detail: "The class locations" },
        { mark: "when", title: "When", value: <AConfirmer />, detail: "Days, times and length" },
        { mark: "price", title: "Price", value: <AConfirmer />, detail: "The classes aren’t reimbursed by supplementary health insurance." },
        { mark: "who", title: "Teacher", value: "Sofia Costa", detail: "Yoga teacher trained in India and Switzerland. In French." },
      ],
    },
  },
  es: {
    meta: {
      title: "Clases de yoga en Ginebra",
      description:
        "Clases de vinyasa, yoga flow y yoga dinámico en Ginebra con Sofia Costa. En grupo, en privado o en el parque. No hace falta ser fuerte ni flexible.",
    },
    tipo: "Clases de yoga: vinyasa, yoga flow y yoga dinámico",
    fil: "Clases",
    titulo: (
      <>
        Clases de yoga <Mano last>dinámico</Mano>
        <br />
        en Ginebra
      </>
    ),
    whatsapp: "Escribir por WhatsApp",
    etiqueta: "Una mujer en la postura del guerrero II sobre una esterilla de yoga, con los brazos extendidos y la mirada hacia la mano delantera",
    doors: {
      titulo: "Tres formas de practicar",
      frase: (
        <>
          El mismo yoga, de tres <Souligne>formas</Souligne>.
        </>
      ),
      doors: [
        { id: "groupe", titulo: "En grupo", texto: "La clase colectiva, para practicar con otras personas.", ver: "Ver la clase en grupo" },
        { id: "parc", titulo: "En el parque", texto: "Yoga al aire libre, en la temporada cálida.", ver: "Ver el yoga en el parque" },
        { id: "prive", titulo: "En privado", texto: "Una clase solo para ti.", ver: "Ver las clases privadas" },
      ],
      entreprise: { texto: "¿Eres una empresa? También doy clases de yoga en empresas.", enlace: "Escríbeme para hablarlo" },
    },
    enseigne: {
      titulo: "Lo que enseño",
      frase: "Una práctica dinámica, diferente y alegre, para concentrarte en tu cuerpo y, sobre todo, moverte con consciencia.",
      detalle: "Lo más importante es divertirte y disfrutar. El resultado físico es solo una consecuencia.",
      inspire: "inhala",
      expire: "exhala",
      figura: "Una pequeña silueta que encadena un saludo al sol al ritmo de la respiración",
      estilos: [
        { nombre: "Vinyasa", texto: "Las posturas se encadenan con fluidez, y cada movimiento sigue la respiración." },
        { nombre: "Yoga flow", texto: "Un nombre que suele darse al vinyasa: pasas de una postura a otra sin detenerte, al ritmo de la respiración." },
        { nombre: "Yoga dinámico", texto: "Un yoga en movimiento, más tónico, para concentrarte en tu cuerpo y moverte con consciencia." },
      ],
    },
    groupe: {
      titulo: "En grupo",
      frase: (
        <>
          Practicar con otras personas, cada cual a <Souligne>su ritmo</Souligne>.
        </>
      ),
      facts: [
        { title: "Nivel", value: "Todos los niveles", detail: "No hace falta ser fuerte ni flexible." },
        { title: "Dónde y cuándo", value: <AConfirmer />, detail: "Los lugares, los días y los horarios llegarán pronto." },
        { title: "Idioma", value: "Francés", detail: "Con Sofia Costa." },
      ],
    },
    groupeBoton: "Preguntar dónde y cuándo",
    parc: {
      titulo: "En el parque",
      frase: (
        <>
          En la temporada cálida, yoga <Souligne>al aire libre</Souligne>.
        </>
      ),
      facts: [
        { title: "Temporada", value: <AConfirmer />, detail: "Cuando el tiempo lo permite." },
        { title: "Lugares", value: <AConfirmer />, detail: "Los parques donde nos encontramos." },
        { title: "Reserva", value: "Por mensaje", detail: "Escríbeme y te digo dónde y cuándo." },
      ],
    },
    parcEnlace: "Avisarme de la próxima fecha",
    cours: {
      titulo: "Un vistazo a una clase",
      foto: "Un grupo en movimiento en una sala luminosa",
      boton: "Reservar mi primera clase",
    },
    aporta: {
      titulo: "Lo que la práctica te aporta",
      items: [
        { id: "breath", pose: "seated", titulo: "La respiración", texto: "Cada movimiento sigue tu respiración." },
        { id: "strength", pose: "warrior", titulo: "La fuerza", texto: "Apoyos estables, que aguantan en el esfuerzo." },
        { id: "back", pose: "cobra", titulo: "La espalda", texto: "Una espalda que se suelta y se endereza." },
        { id: "calm", pose: "child", titulo: "La calma", texto: "La cabeza se vacía, lo que dura una clase." },
        { id: "you", pose: "star", titulo: "El placer", texto: "Moverte, sudar un poco y, sobre todo, divertirte." },
      ],
    },
    infos: {
      lead: "Los lugares, los horarios y los precios llegarán pronto. Mientras tanto, escríbeme.",
      boxes: [
        { mark: "where", title: "Dónde", value: <AConfirmer />, detail: "Los lugares de las clases" },
        { mark: "when", title: "Cuándo", value: <AConfirmer />, detail: "Los días, los horarios y la duración" },
        { mark: "price", title: "Precio", value: <AConfirmer />, detail: "El seguro complementario no reembolsa las clases." },
        { mark: "who", title: "Con quién", value: "Sofia Costa", detail: "Profesora de yoga formada en la India y en Suiza. En francés." },
      ],
    },
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await idiomaActual();
  return metadatos(idioma, "/cours-de-yoga-geneve", TEXTOS[idioma].meta);
}

/** a way of taking the class, as a stop of the page: the title, its sentence, a drawing that moves, three facts in
 *  sand boxes and one action under them. The park's has the garden's plants at its sides */
function Format({ id, t, drawing, action, plants = false }: { id: string; t: TextosFormat; drawing?: ReactNode; action: ReactNode; plants?: boolean }) {
  return (
    <StoryStop id={id}>
      <div className="relative w-full">
        <h2 className="titre text-[clamp(2.3rem,4.8vw,3.8rem)]">{t.titulo}</h2>
        <p className="story-say entra mx-auto mt-5 max-w-[30rem] text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.25] text-balance">{t.frase}</p>
        {plants && (
          <>
            <SidePlants className="story-plants entra absolute -bottom-[6.2rem] left-0 w-[clamp(9rem,17vw,15rem)] max-lg:hidden" />
            <SidePlants className="story-plants entra absolute right-0 -bottom-[6.2rem] w-[clamp(9rem,17vw,15rem)] -scale-x-100 max-lg:hidden" />
          </>
        )}
      </div>
      {drawing && <div className="story-then entra mt-8 flex justify-center lg:mt-10">{drawing}</div>}
      <ul className="relative mt-10 grid w-full gap-4 sm:grid-cols-3 lg:mt-12 lg:gap-5">
        {t.facts.map((fact) => (
          <li key={fact.title} className="story-then entra flex flex-col items-center rounded-[1.75rem] bg-arena px-6 py-8 lg:py-10">
            <h3 className="text-[0.85rem] font-bold tracking-[0.08em] uppercase opacity-70">{fact.title}</h3>
            <p className="titre mt-3 flex min-h-[2.4rem] items-center text-[clamp(1.6rem,2.2vw,2rem)] normal-case">{fact.value}</p>
            <p className="mt-2 max-w-[15rem] text-[1rem] leading-snug opacity-80">{fact.detail}</p>
          </li>
        ))}
      </ul>
      <div className="story-then entra mt-9 flex flex-col items-center lg:mt-12">{action}</div>
    </StoryStop>
  );
}

export default async function CoursDeYoga() {
  const idioma = await idiomaActual();
  const t = TEXTOS[idioma];
  const ui = await interfaz();
  const ouQuand = enlaceWhatsApp(MENSAJES[idioma].ouQuand);
  return (
    <main>
      <DatosEstructurados
        datos={[
          servicio(idioma, { nombre: t.meta.title, tipo: t.tipo, ruta: "/cours-de-yoga-geneve", descripcion: t.meta.description }),
          preguntasFrecuentes(idioma, PREGUNTAS_COURS[idioma]),
        ]}
      />
      {/* the opening waits while the leaves rise over it: the two share this box, which is what lets it go. The
          same garden as the prenatal and postnatal pages, by day, with the warrior on her mat on the grass */}
      <div className="relative">
        <EnteteDePage
          fil={t.fil}
          titulo={t.titulo}
          acciones={
            <Magnetique>
              <a className="boton" href={enlaceWhatsApp(MENSAJES[idioma].cours)} target="_blank" rel="noopener noreferrer">
                {t.whatsapp}
              </a>
            </Magnetique>
          }
          scene={
            <GardenScene wide>
              <IlustracionQueRespira viewBox="0 0 560 420" etiqueta={t.etiqueta} className="h-full w-full" torso="282 180">
                <Guerrier />
              </IlustracionQueRespira>
            </GardenScene>
          }
        />
        <LeafCurtain />
      </div>

      {/* the three doors: in a group, in the park, one-to-one */}
      <StoryArrival>
        <Doors t={t.doors} idioma={idioma} entreprise={enlaceWhatsApp(MENSAJES[idioma].entreprise)} />
      </StoryArrival>

      {/* what she teaches, in her words, with a figure going round a sun salutation at the site's breath, the way a
          vinyasa follows it, and the three styles' names */}
      <StoryArrival>
        <StoryStop id="styles">
          <h2 className="titre text-[clamp(2.3rem,4.8vw,3.8rem)]">{t.enseigne.titulo}</h2>
          <p className="story-say entra mx-auto mt-5 max-w-[36rem] text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.25] text-balance">{t.enseigne.frase}</p>
          <p className="story-then entra mt-5 max-w-[34rem] text-[1.1rem] leading-relaxed opacity-80">{t.enseigne.detalle}</p>
          <SunSalutation className="story-then entra mt-10 lg:mt-12" inhale={t.enseigne.inspire} exhale={t.enseigne.expire} label={t.enseigne.figura} />
          <ol className="mt-10 grid w-full gap-6 text-left lg:mt-14 lg:grid-cols-3 lg:gap-8 lg:text-center">
            {t.enseigne.estilos.map((estilo, i) => (
              <li key={estilo.nombre} className="story-then entra flex flex-col items-start border-t border-verde/20 pt-5 lg:items-center">
                <span className="mano text-[2.2rem] leading-none" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="titre mt-2 text-[clamp(1.7rem,2.6vw,2.2rem)]">{estilo.nombre}</h3>
                <p className="mt-2 max-w-[22rem] text-[1.05rem] leading-relaxed opacity-80">{estilo.texto}</p>
              </li>
            ))}
          </ol>
        </StoryStop>
      </StoryArrival>

      {/* the two ways told on this page; the private class has its own page. In the group, three figures flow
          through the same standing poses, each a pose behind the one before; in the park, a figure in tree pose
          keeps its balance under the tree */}
      <StoryArrival>
        <Format
          id="groupe"
          t={t.groupe}
          drawing={
            <div className="flex items-end gap-3 lg:gap-8">
              {CLASS.map((outfit, i) => (
                <div key={outfit} className="flex flex-col items-center">
                  <Flow sequence={CLASS_FLOW} offset={i} outfit={outfit} className="w-24 lg:w-32" />
                  <span aria-hidden="true" className="mt-1 block h-2 w-[82%] rounded-full bg-celeste-clara" />
                </div>
              ))}
            </div>
          }
          action={
            <Magnetique>
              <a className="boton" href={ouQuand} target="_blank" rel="noopener noreferrer">
                <IconoWhatsApp className="h-5 w-5" />
                {t.groupeBoton}
              </a>
            </Magnetique>
          }
        />
      </StoryArrival>
      <StoryArrival>
        <Format
          id="parc"
          t={t.parc}
          plants
          drawing={
            <div className="flex items-end">
              <Tree className="h-32 w-28 lg:h-40 lg:w-32" />
              <div className="-ml-6 flex flex-col items-center">
                <Breathing sway className="w-24 lg:w-32">
                  <Figure pose="tree" className="w-full" />
                </Breathing>
                <span aria-hidden="true" className="mt-1 block h-2 w-[60%] rounded-full bg-salvia-clara" />
              </div>
            </div>
          }
          action={
            <a className="enlace font-bold" href={ouQuand} target="_blank" rel="noopener noreferrer">
              {t.parcEnlace}
            </a>
          }
        />
      </StoryArrival>

      {/* a look at a class, as the home shows it: the wide frame, with this page's question on its button */}
      <PreviewClass id="cours" t={t.cours} mensaje="cours" detail="flowers" />

      <StoryArrival>
        <WhatItBrings id="apports" t={t.aporta} kind="branch" />
      </StoryArrival>
      {/* the end of the day at the house: the practical facts in four boxes, and the ask */}
      <StoryArrival>
        <ComeHome id="infos" title={ui.infosPratiques} lead={t.infos.lead} boxes={t.infos.boxes} button={ui.preguntarWhatsApp} href={ouQuand} />
      </StoryArrival>
      <StoryArrival>
        <Questions preguntas={PREGUNTAS_COURS[idioma]} garden />
      </StoryArrival>
    </main>
  );
}
