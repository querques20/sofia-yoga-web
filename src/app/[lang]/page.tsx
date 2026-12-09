import type { Metadata } from "next";
import { Bande, type TextosBande } from "@/components/Bande";
import { Hero, type TextosHero } from "@/components/Hero";
import { Closing, type TextosClosing } from "@/components/home/Closing";
import { Courses, type TextosCourses } from "@/components/home/Courses";
import { Invitation, type TextosInvitation } from "@/components/home/Invitation";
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
      prenatal: { nombre: "Prénatal", alt: "Une femme enceinte de profil, une main sous le ventre" },
      postPartum: { nombre: "Postnatal", alt: "Une maman qui tient son nouveau-né dans les bras" },
      groupe: { nombre: nombreDeClase("groupe", "fr"), alt: "Des élèves qui s’étirent sur leur tapis, en cours" },
      prives: { nombre: nombreDeClase("prives", "fr"), alt: "Sofia en équilibre sur les mains, sur un parquet" },
      parc: { nombre: nombreDeClase("parc", "fr"), alt: "Sofia dans la posture du danseur, sur un chemin de campagne" },
      ateliers: { nombre: "Événements", alt: "Un groupe assis en cercle dans une salle lumineuse" },
    },
  } satisfies TextosHero,
  // her own words (her bio of 18/7, as on the About page), cut to the Home's size: nothing here is new
  invitation: {
    lineas: ["Nul besoin d’être", "fort.e ou souple,"],
    mano: "viens comme tu es",
    presentacion: "Je m’appelle Sofia Costa et je suis professeure de yoga.",
    ensenanza:
      "Je propose un enseignement dynamique alliant pranayama, mouvement fonctionnel et système myofascial, dans un cadre bienveillant et inclusif, car je crois fermement que le yoga est pour touxtes !",
    historia: "Mon histoire",
  } satisfies TextosInvitation,
  // when she replies is not confirmed, so it is not said
  cierre: {
    texto: "Pour une question sur les cours, écris-moi par WhatsApp, par e-mail ou sur Instagram.",
    momentos: "Moments de cours",
  } satisfies TextosClosing,
  // what she offers, by who is reading: the three ways to take a class are one row, not three doors
  // the Home's second scene: her three practices, one card each, so that the site reads as hers and not as a
  // prenatal one (Sofia, 2026-12-01). The title and the line are Mateo's provisional ones of 2026-12-02; each
  // sentence re-cuts its page's own opening lines. Sofia's words replace them when they come
  pratiques: {
    titulo: ["Un yoga pour chaque", "moment"],
    intro: "Pendant la grossesse, après la naissance et tous les jours\u00a0: trois pratiques, à ton rythme.",
    aria: "Les trois pratiques",
    items: {
      prenatal: {
        para: "Pendant la grossesse",
        nombre: "Yoga prénatal",
        texto: "Pour continuer à bouger pendant ta grossesse, trimestre par trimestre.",
        ver: "Voir le yoga prénatal",
        dibujo: "Une femme enceinte de profil, les yeux fermés, une main posée sur le ventre",
      },
      postPartum: {
        para: "Après la naissance",
        nombre: "Post-partum",
        texto: "Pour reprendre le mouvement après l’accouchement\u00a0: en douceur, puis petit à petit.",
        ver: "Voir le yoga post-partum",
        dibujo: "Une jeune maman de profil, les yeux fermés, qui serre contre elle son bébé emmailloté",
      },
      dynamique: {
        para: "Pour toutes et tous",
        nombre: "Yoga dynamique",
        texto: "Vinyasa et yoga flow, en groupe, en privé ou au parc. Nul besoin d’être fort.e ou souple, viens comme tu es\u00a0:)",
        ver: "Voir les cours",
        dibujo: "Une femme dans la posture du guerrier II sur un tapis de yoga, les bras tendus, le regard vers la main avant",
      },
    },
  } satisfies TextosCourses,
  ou: {
    titulo: "Par où commencer ?",
    situaciones: [
      { frase: "Je suis enceinte et j’ai envie de bouger", detalle: "Yoga prénatal, avec l’accord de ta sage-femme ou de ta gynécologue." },
      { frase: "Je viens d’accoucher", detalle: "Yoga post-partum, après la rééducation du périnée avec une physio." },
      { frase: "Je cherche un cours de yoga dynamique", detalle: "Vinyasa et yoga flow, en groupe, en privé ou au parc." },
    ],
    ateliers: { texto: "Il y a aussi des événements et des ateliers. Aucun n’est annoncé pour le moment.", enlace: "Voir les événements" },
  } satisfies TextosWhereToStart,
  // she has not given a video yet: the frame says so. The photo is one of the Home's, provisional as they are
  apercu: {
    titulo: "Aperçu d’un cours",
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
        prenatal: { nombre: "Prenatal", alt: "A pregnant woman in profile, one hand under her belly" },
        postPartum: { nombre: "Postnatal", alt: "A mother holding her newborn in her arms" },
        groupe: { nombre: nombreDeClase("groupe", "en"), alt: "Students stretching on their mats during a class" },
        prives: { nombre: nombreDeClase("prives", "en"), alt: "Sofia balancing on her hands on a wooden floor" },
        parc: { nombre: nombreDeClase("parc", "en"), alt: "Sofia in dancer’s pose on a country path" },
        ateliers: { nombre: "Events", alt: "A group sitting in a circle in a bright room" },
      },
    },
    invitation: {
      lineas: ["No need to be", "strong or flexible,"],
      mano: "come as you are",
      presentacion: "My name is Sofia Costa and I’m a yoga teacher.",
      ensenanza:
        "I teach a dynamic approach that combines pranayama, functional movement and the myofascial system, in a kind and inclusive setting, because I firmly believe yoga is for everyone!",
      historia: "My story",
    },
    cierre: {
      texto: "Got a question about the classes? Write to me on WhatsApp, by email or on Instagram.",
      momentos: "Moments from class",
    },
    pratiques: {
      titulo: ["A yoga for every", "moment"],
      intro: "During pregnancy, after the birth and every day: three practices, at your own pace.",
      aria: "The three practices",
      items: {
        prenatal: {
          para: "During pregnancy",
          nombre: "Prenatal yoga",
          texto: "To keep moving through your pregnancy, trimester by trimester.",
          ver: "See prenatal yoga",
          dibujo: "A pregnant woman in profile, her eyes closed, one hand resting on her belly",
        },
        postPartum: {
          para: "After the birth",
          nombre: "Postnatal yoga",
          texto: "To move again after the birth: gently, then step by step.",
          ver: "See postnatal yoga",
          dibujo: "A young mum in profile, eyes closed, holding her swaddled baby close",
        },
        dynamique: {
          para: "For everyone",
          nombre: "Dynamic yoga",
          texto: "Vinyasa and yoga flow, in a group, one-to-one or in the park. No need to be strong or flexible, come as you are\u00a0:)",
          ver: "See the classes",
          dibujo: "A woman in warrior II pose on a yoga mat, arms outstretched, gazing towards her front hand",
        },
      },
    },
    ou: {
      titulo: "Where to start?",
      situaciones: [
        { frase: "I’m pregnant and I want to move", detalle: "Prenatal yoga, with the go-ahead of your midwife or gynaecologist." },
        { frase: "I’ve just given birth", detalle: "Postnatal yoga, after pelvic floor rehab with a physio." },
        { frase: "I’m looking for a dynamic yoga class", detalle: "Vinyasa and yoga flow, in a group, one to one or in the park." },
      ],
      ateliers: { texto: "There are events and workshops too. None is announced for now.", enlace: "See the events" },
    },
    apercu: {
      titulo: "A look at a class",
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
        prenatal: { nombre: "Prenatal", alt: "Una mujer embarazada de perfil, con una mano bajo el vientre" },
        postPartum: { nombre: "Posnatal", alt: "Una madre con su recién nacido en brazos" },
        groupe: { nombre: nombreDeClase("groupe", "es"), alt: "Alumnas estirándose sobre sus esterillas, en clase" },
        prives: { nombre: nombreDeClase("prives", "es"), alt: "Sofia en equilibrio sobre las manos, sobre un suelo de madera" },
        parc: { nombre: nombreDeClase("parc", "es"), alt: "Sofia en la postura del bailarín, en un camino de campo" },
        ateliers: { nombre: "Eventos", alt: "Un grupo sentado en círculo en una sala luminosa" },
      },
    },
    invitation: {
      lineas: ["No hace falta ser", "fuerte ni flexible,"],
      mano: "ven tal como eres",
      presentacion: "Me llamo Sofia Costa y soy profesora de yoga.",
      ensenanza:
        "Propongo una enseñanza dinámica que combina pranayama, movimiento funcional y sistema miofascial, en un ambiente acogedor e inclusivo, ¡porque creo firmemente que el yoga es para todo el mundo!",
      historia: "Mi historia",
    },
    cierre: {
      texto: "Si tienes una pregunta sobre las clases, escríbeme por WhatsApp, por e-mail o por Instagram.",
      momentos: "Momentos de clase",
    },
    pratiques: {
      titulo: ["Un yoga para cada", "momento"],
      intro: "Durante el embarazo, después del parto y todos los días: tres prácticas, a tu ritmo.",
      aria: "Las tres prácticas",
      items: {
        prenatal: {
          para: "Durante el embarazo",
          nombre: "Yoga prenatal",
          texto: "Para seguir moviéndote durante el embarazo, trimestre a trimestre.",
          ver: "Ver el yoga prenatal",
          dibujo: "Una mujer embarazada de perfil, con los ojos cerrados y una mano sobre el vientre",
        },
        postPartum: {
          para: "Después del parto",
          nombre: "Yoga posparto",
          texto: "Para volver a moverte después del parto: con suavidad y poco a poco.",
          ver: "Ver el yoga posparto",
          dibujo: "Una joven mamá de perfil, con los ojos cerrados, que abraza contra sí a su bebé envuelto en una mantita",
        },
        dynamique: {
          para: "Para todas y todos",
          nombre: "Yoga dinámico",
          texto: "Vinyasa y yoga flow, en grupo, en privado o en el parque. No hace falta ser fuerte ni flexible: ven tal como eres\u00a0:)",
          ver: "Ver las clases",
          dibujo: "Una mujer en la postura del guerrero II sobre una esterilla de yoga, con los brazos extendidos y la mirada hacia la mano delantera",
        },
      },
    },
    ou: {
      titulo: "¿Por dónde empezar?",
      situaciones: [
        { frase: "Estoy embarazada y tengo ganas de moverme", detalle: "Yoga prenatal, con el visto bueno de tu matrona o de tu ginecóloga." },
        { frase: "Acabo de dar a luz", detalle: "Yoga posparto, después de la reeducación del suelo pélvico con una fisioterapeuta." },
        { frase: "Busco una clase de yoga dinámico", detalle: "Vinyasa y yoga flow, en grupo, en privado o en el parque." },
      ],
      ateliers: { texto: "También hay eventos y talleres. Por ahora no hay ninguno anunciado.", enlace: "Ver los eventos" },
    },
    apercu: {
      titulo: "Un vistazo a una clase",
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
      <div className="hero-stage">
        <Hero t={t.hero} />
      </div>
      <Courses t={t.pratiques} />
      <WhereToStart t={t.ou} />
      <Invitation t={t.invitation} />
      {/* one scene: the look at a class waits in place while the band rises over it (globals.css) */}
      <div className="apercu-scene">
        <PreviewClass t={t.apercu} detail="leaves" />
        <Closing t={t.cierre} voces={t.temoignages} />
      </div>
      <Bande t={t.bande} />
    </main>
  );
}
