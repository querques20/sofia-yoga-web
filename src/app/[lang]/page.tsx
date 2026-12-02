import type { Metadata } from "next";
import { Bande, type TextosBande } from "@/components/Bande";
import { Hero, type TextosHero } from "@/components/Hero";
import { Closing, type TextosClosing } from "@/components/home/Closing";
import { Invitation, type TextosInvitation } from "@/components/home/Invitation";
import { PracticesScene, type TextosPractices } from "@/components/home/PracticesScene";
import { PreviewClass, type TextosPreviewClass } from "@/components/home/PreviewClass";
import type { TextosTestimonials } from "@/components/home/Testimonials";
import { WhereToStart, type TextosWhereToStart } from "@/components/home/WhereToStart";
import { DatosEstructurados } from "@/components/pagina/DatosEstructurados";
import { persona, negocio } from "@/lib/datos-estructurados";
import { idiomaActual } from "@/lib/idioma-actual";
import type { Idioma } from "@/lib/idiomas";
import { metadatos } from "@/lib/metadatos";
import { nombreDeClase } from "@/lib/navegacion";

// los textos de la página en cada idioma (EN y ES, borrador para revisión nativa). El título de la pestaña es el del
// layout; aquí solo va la descripción
const fr = {
  meta: {
    description: "Yoga prénatal, post-partum et cours de yoga dynamique à Genève, avec Sofia Costa. En groupe, en privé ou au parc.",
  },
  hero: {
    lineas: ["Yoga prénatal,", "post-partum et", "cours de yoga"],
    lugar: "à Genève",
    sub: "Une pratique dynamique, différente et joyeuse, pour bouger en conscience. Avec Sofia Costa.",
    whatsapp: "Écrire sur WhatsApp",
    puertasAria: "Ce que je propose",
    puertas: {
      prenatal: { nombre: "Yoga prénatal", alt: "Une femme enceinte de profil, une main sous le ventre" },
      postPartum: { nombre: "Post-partum", alt: "Une maman qui tient son nouveau-né dans les bras" },
      groupe: { nombre: nombreDeClase("groupe", "fr"), alt: "Des élèves qui s’étirent sur leur tapis, en cours" },
      prives: { nombre: nombreDeClase("prives", "fr"), alt: "Sofia en équilibre sur les mains, sur un parquet" },
      parc: { nombre: nombreDeClase("parc", "fr"), alt: "Sofia dans la posture du danseur, sur un chemin de campagne" },
      ateliers: { nombre: "Ateliers", alt: "Un groupe assis en cercle dans une salle lumineuse" },
    },
  } satisfies TextosHero,
  // her own words (her bio of 18/7, as on the About page), cut to the Home's size: nothing here is new
  invitation: {
    lineas: ["Nul besoin d’être", "fort.e ou souple,"],
    mano: "viens comme tu es",
    presentacion: "Je m’appelle Sofia Costa et je suis professeure de yoga à Genève.",
    ensenanza:
      "Je propose un enseignement dynamique alliant pranayama, mouvement fonctionnel et système myofascial, dans un cadre bienveillant et inclusif, car je crois fermement que le yoga est pour touxtes !",
    historia: "Mon histoire",
  } satisfies TextosInvitation,
  // when she replies is not confirmed, so it is not said
  cierre: {
    texto: "Pour une question sur les cours, écris-moi par WhatsApp, par e-mail ou sur Instagram.",
    momentos: "Moments de cours",
  } satisfies TextosClosing,
  // her three practices, one after the other. Each line is its own page's opening sentence; the title, the intro
  // and the small lines («Pendant la grossesse»…) are ours and provisional until Sofia sends her texts
  pratiques: {
    titulo: ["Un yoga pour chaque", "moment"],
    intro: "Pendant la grossesse, après la naissance et tous les jours : trois pratiques, à ton rythme.",
    practicasAria: "Les trois pratiques",
    practicas: [
      {
        nombre: "Yoga prénatal",
        para: "Pendant la grossesse",
        texto: "Un cours pensé pour toi si tu es enceinte et que tu souhaites continuer à bouger consciemment pendant ta grossesse.",
        ver: "Voir le yoga prénatal",
      },
      {
        nombre: "Post-partum",
        para: "Après la naissance",
        texto: "Pour reprendre le mouvement après l’accouchement, de l’intensité la plus douce à la plus exigeante.",
        ver: "Voir le yoga post-partum",
      },
      {
        nombre: "Yoga dynamique",
        para: "Pour toutes et tous",
        texto: "Vinyasa et yoga flow, en groupe, en privé ou au parc. Nul besoin d’être fort.e ou souple, viens comme tu es :)",
        ver: "Voir les cours",
      },
    ],
  } satisfies TextosPractices,
  // what she offers, by who is reading: the three ways to take a class are one row, not three doors
  ou: {
    titulo: "Par où commencer ?",
    situaciones: [
      { frase: "Je suis enceinte et j’ai envie de bouger", detalle: "Yoga prénatal, avec l’accord de ta sage-femme ou de ta gynécologue." },
      { frase: "Je viens d’accoucher", detalle: "Yoga post-partum, après la rééducation du périnée avec une physio." },
      { frase: "Je cherche un cours de yoga dynamique", detalle: "Vinyasa et yoga flow, en groupe, en privé ou au parc." },
    ],
    ateliers: { texto: "Il y a aussi des ateliers. Aucun n’est annoncé pour le moment.", enlace: "Voir les ateliers" },
  } satisfies TextosWhereToStart,
  // she has not given a video yet: the frame says so. The photo is one of the Home's, provisional as they are
  apercu: {
    titulo: "Aperçu d’un cours",
    texto: "Regarde à quoi ressemble un cours avant de te décider.",
    foto: "Un groupe assis en cercle dans une salle lumineuse",
    boton: "Réserver mon premier cours",
  } satisfies TextosPreviewClass,
  // she has not given any testimonial yet: the place says so, and the cards are SAMPLES written by us, each one
  // marked as an example. They are not to be published as they are: hers replace them
  temoignages: {
    titulo: "Ce qu’on dit des cours",
    ejemplo: "Exemple",
    ejemplos: [
      { cita: "J’arrivais fatiguée et je repartais plus légère. Sofia adapte chaque posture, on ne se sent jamais jugée.", de: "Une élève", clase: "Yoga prénatal" },
      { cita: "Reprendre en douceur après la naissance, à mon rythme : c’était exactement ce qu’il me fallait.", de: "Une élève", clase: "Yoga post-partum" },
      { cita: "Des cours dynamiques, mais toujours avec le souffle. On transpire et on repart apaisée.", de: "Une élève", clase: "Vinyasa" },
      { cita: "Je n’avais jamais fait de yoga. Sofia explique tout simplement, et on se sent vite à l’aise.", de: "Une élève", clase: "Cours privés" },
      { cita: "Un moment pour moi dans la semaine. J’en ressors détendue, la tête plus claire.", de: "Une élève", clase: "Yoga prénatal" },
      { cita: "Sofia fait attention à chacune. Je me suis sentie en sécurité du premier au dernier cours.", de: "Une élève", clase: "Yoga prénatal" },
      { cita: "Après la naissance, j’avais besoin de me retrouver. Ces cours m’ont aidée à reprendre confiance.", de: "Une élève", clase: "Yoga post-partum" },
      { cita: "L’ambiance est douce, sans compétition. On vient comme on est.", de: "Une élève", clase: "Vinyasa" },
    ],
  } satisfies TextosTestimonials,
  bande: {
    palabras: ["Yoga prénatal", "Post-partum", "Vinyasa", "Yoga flow", "En groupe", "En privé", "Au parc"],
  } satisfies TextosBande,
};

const TEXTOS: Record<Idioma, typeof fr> = {
  fr,
  en: {
    meta: {
      description: "Prenatal yoga, postnatal yoga and dynamic yoga classes in Geneva, with Sofia Costa. In a group, one to one or in the park.",
    },
    hero: {
      lineas: ["Prenatal yoga,", "postpartum and", "yoga classes"],
      lugar: "in Geneva",
      sub: "A dynamic, different and joyful practice, to move with awareness. With Sofia Costa.",
      whatsapp: "Write on WhatsApp",
      puertasAria: "What I offer",
      puertas: {
        prenatal: { nombre: "Prenatal yoga", alt: "A pregnant woman in profile, one hand under her belly" },
        postPartum: { nombre: "Postpartum", alt: "A mother holding her newborn in her arms" },
        groupe: { nombre: nombreDeClase("groupe", "en"), alt: "Students stretching on their mats during a class" },
        prives: { nombre: nombreDeClase("prives", "en"), alt: "Sofia balancing on her hands on a wooden floor" },
        parc: { nombre: nombreDeClase("parc", "en"), alt: "Sofia in dancer’s pose on a country path" },
        ateliers: { nombre: "Workshops", alt: "A group sitting in a circle in a bright room" },
      },
    },
    invitation: {
      lineas: ["No need to be", "strong or flexible,"],
      mano: "come as you are",
      presentacion: "My name is Sofia Costa and I’m a yoga teacher in Geneva.",
      ensenanza:
        "I teach a dynamic approach that combines pranayama, functional movement and the myofascial system, in a kind and inclusive setting, because I firmly believe yoga is for everyone!",
      historia: "My story",
    },
    cierre: {
      texto: "Got a question about the classes? Write to me on WhatsApp, by email or on Instagram.",
      momentos: "Moments from class",
    },
    // her three practices, one after the other. Each line is its own page's opening sentence; the title, the intro
    // and the small lines («Pendant la grossesse»…) are ours and provisional until Sofia sends her texts
    pratiques: {
      titulo: ["A yoga for every", "moment"],
      intro: "During pregnancy, after birth and every day: three practices, at your own pace.",
      practicasAria: "The three practices",
      practicas: [
        {
          nombre: "Prenatal yoga",
          para: "During pregnancy",
          texto: "A class designed for you if you’re pregnant and want to keep moving mindfully throughout your pregnancy.",
          ver: "See prenatal yoga",
        },
        {
          nombre: "Postnatal",
          para: "After birth",
          texto: "To get moving again after giving birth, from the gentlest intensity to the most demanding.",
          ver: "See postnatal yoga",
        },
        {
          nombre: "Dynamic yoga",
          para: "For everyone",
          texto: "Vinyasa and yoga flow, in a group, one-to-one or in the park. No need to be strong or flexible, come as you are :)",
          ver: "See the classes",
        },
      ],
    },
    ou: {
      titulo: "Where to start?",
      situaciones: [
        { frase: "I’m pregnant and I want to move", detalle: "Prenatal yoga, with the go-ahead of your midwife or gynaecologist." },
        { frase: "I’ve just given birth", detalle: "Postnatal yoga, after pelvic floor rehab with a physio." },
        { frase: "I’m looking for a dynamic yoga class", detalle: "Vinyasa and yoga flow, in a group, one to one or in the park." },
      ],
      ateliers: { texto: "There are workshops too. None is announced for now.", enlace: "See the workshops" },
    },
    apercu: {
      titulo: "Preview a class",
      texto: "See what a class looks like before you decide.",
      foto: "A group sitting in a circle in a bright room",
      boton: "Book my first class",
    },
    temoignages: {
      titulo: "What people say about the classes",
      ejemplo: "Example",
      ejemplos: [
        { cita: "I’d arrive tired and leave feeling lighter. Sofia adapts every pose, and you never feel judged.", de: "A student", clase: "Prenatal yoga" },
        { cita: "Starting again gently after the birth, at my own pace: it was exactly what I needed.", de: "A student", clase: "Postnatal yoga" },
        { cita: "Dynamic classes, but always with the breath. You work up a sweat and leave feeling calm.", de: "A student", clase: "Vinyasa" },
        { cita: "I had never done yoga. Sofia explains everything simply, and you soon feel at ease.", de: "A student", clase: "Private classes" },
        { cita: "A moment for myself in the week. I come out relaxed, with a clearer head.", de: "A student", clase: "Prenatal yoga" },
        { cita: "Sofia pays attention to each of us. I felt safe from the first class to the last.", de: "A student", clase: "Prenatal yoga" },
        { cita: "After the birth I needed to find myself again. These classes helped me get my confidence back.", de: "A student", clase: "Postnatal yoga" },
        { cita: "The mood is gentle, with no competition. You come as you are.", de: "A student", clase: "Vinyasa" },
      ],
    },
    bande: {
      palabras: ["Prenatal yoga", "Postnatal", "Vinyasa", "Yoga flow", "In a group", "One to one", "In the park"],
    },
  },
  es: {
    meta: {
      description: "Yoga prenatal, posparto y clases de yoga dinámico en Ginebra, con Sofia Costa. En grupo, en privado o en el parque.",
    },
    hero: {
      lineas: ["Yoga prenatal,", "posparto y", "clases de yoga"],
      lugar: "en Ginebra",
      sub: "Una práctica dinámica, distinta y alegre, para moverte con conciencia. Con Sofia Costa.",
      whatsapp: "Escribir por WhatsApp",
      puertasAria: "Lo que ofrezco",
      puertas: {
        prenatal: { nombre: "Yoga prenatal", alt: "Una mujer embarazada de perfil, con una mano bajo el vientre" },
        postPartum: { nombre: "Posparto", alt: "Una madre con su recién nacido en brazos" },
        groupe: { nombre: nombreDeClase("groupe", "es"), alt: "Alumnas estirándose sobre sus esterillas, en clase" },
        prives: { nombre: nombreDeClase("prives", "es"), alt: "Sofia en equilibrio sobre las manos, sobre un suelo de madera" },
        parc: { nombre: nombreDeClase("parc", "es"), alt: "Sofia en la postura del bailarín, en un camino de campo" },
        ateliers: { nombre: "Talleres", alt: "Un grupo sentado en círculo en una sala luminosa" },
      },
    },
    invitation: {
      lineas: ["No hace falta ser", "fuerte ni flexible,"],
      mano: "ven tal como eres",
      presentacion: "Me llamo Sofia Costa y soy profesora de yoga en Ginebra.",
      ensenanza:
        "Propongo una enseñanza dinámica que combina pranayama, movimiento funcional y sistema miofascial, en un ambiente acogedor e inclusivo, ¡porque creo firmemente que el yoga es para todo el mundo!",
      historia: "Mi historia",
    },
    cierre: {
      texto: "Si tienes una pregunta sobre las clases, escríbeme por WhatsApp, por e-mail o por Instagram.",
      momentos: "Momentos de clase",
    },
    // her three practices, one after the other. Each line is its own page's opening sentence; the title, the intro
    // and the small lines («Pendant la grossesse»…) are ours and provisional until Sofia sends her texts
    pratiques: {
      titulo: ["Un yoga para cada", "momento"],
      intro: "Durante el embarazo, después del parto y todos los días: tres prácticas, a tu ritmo.",
      practicasAria: "Las tres prácticas",
      practicas: [
        {
          nombre: "Yoga prenatal",
          para: "Durante el embarazo",
          texto: "Una clase pensada para ti si estás embarazada y quieres seguir moviéndote de forma consciente durante tu embarazo.",
          ver: "Ver el yoga prenatal",
        },
        {
          nombre: "Posparto",
          para: "Después del parto",
          texto: "Para volver a moverte después del parto, de la intensidad más suave a la más exigente.",
          ver: "Ver el yoga posparto",
        },
        {
          nombre: "Yoga dinámico",
          para: "Para todas y todos",
          texto: "Vinyasa y yoga flow, en grupo, en privado o en el parque. No hace falta ser fuerte ni flexible, ven tal como eres :)",
          ver: "Ver las clases",
        },
      ],
    },
    ou: {
      titulo: "¿Por dónde empezar?",
      situaciones: [
        { frase: "Estoy embarazada y tengo ganas de moverme", detalle: "Yoga prenatal, con el visto bueno de tu matrona o de tu ginecóloga." },
        { frase: "Acabo de dar a luz", detalle: "Yoga posparto, después de la reeducación del suelo pélvico con una fisioterapeuta." },
        { frase: "Busco una clase de yoga dinámico", detalle: "Vinyasa y yoga flow, en grupo, en privado o en el parque." },
      ],
      ateliers: { texto: "También hay talleres. Por ahora no hay ninguno anunciado.", enlace: "Ver los talleres" },
    },
    apercu: {
      titulo: "Mira una clase",
      texto: "Mira cómo es una clase antes de decidirte.",
      foto: "Un grupo sentado en círculo en una sala luminosa",
      boton: "Reservar mi primera clase",
    },
    temoignages: {
      titulo: "Lo que se dice de las clases",
      ejemplo: "Ejemplo",
      ejemplos: [
        { cita: "Llegaba cansada y me iba más ligera. Sofia adapta cada postura y nunca te sientes juzgada.", de: "Una alumna", clase: "Yoga prenatal" },
        { cita: "Retomar con suavidad después del parto, a mi ritmo: era justo lo que necesitaba.", de: "Una alumna", clase: "Yoga posparto" },
        { cita: "Clases dinámicas, pero siempre con la respiración. Sudas y sales en calma.", de: "Una alumna", clase: "Vinyasa" },
        { cita: "Nunca había hecho yoga. Sofia lo explica todo con sencillez y enseguida te sientes a gusto.", de: "Una alumna", clase: "Clases privadas" },
        { cita: "Un momento para mí en la semana. Salgo relajada y con la cabeza más despejada.", de: "Una alumna", clase: "Yoga prenatal" },
        { cita: "Sofia está pendiente de cada una. Me sentí segura de la primera a la última clase.", de: "Una alumna", clase: "Yoga prenatal" },
        { cita: "Después del parto necesitaba reencontrarme. Estas clases me ayudaron a recuperar la confianza.", de: "Una alumna", clase: "Yoga posparto" },
        { cita: "El ambiente es suave, sin competición. Vienes como eres.", de: "Una alumna", clase: "Vinyasa" },
      ],
    },
    bande: {
      palabras: ["Yoga prenatal", "Posparto", "Vinyasa", "Yoga flow", "En grupo", "En privado", "En el parque"],
    },
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await idiomaActual();
  return metadatos(idioma, "/", TEXTOS[idioma].meta);
}

export default async function Accueil() {
  const idioma = await idiomaActual();
  const t = TEXTOS[idioma];
  return (
    <main>
      <DatosEstructurados datos={[persona(idioma), negocio(idioma)]} />
      {/* on a computer the cover waits here while the practices' card rises over it (globals.css) */}
      <div className="hero-stage">
        <Hero t={t.hero} />
      </div>
      <PracticesScene t={t.pratiques} />
      <WhereToStart t={t.ou} />
      <Invitation t={t.invitation} />
      {/* one scene: the look at a class waits in place while the band rises over it (globals.css) */}
      <div className="apercu-scene">
        <PreviewClass t={t.apercu} />
        <Closing t={t.cierre} voces={t.temoignages} />
      </div>
      <Bande t={t.bande} />
    </main>
  );
}
