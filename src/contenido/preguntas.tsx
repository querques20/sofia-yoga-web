import Link from "next/link";
import type { ReactNode } from "react";
import { AConfirmer } from "@/components/pagina/AConfirmer";
import { type Idioma, rutaEn } from "@/lib/idiomas";

// las preguntas frecuentes de las páginas de clases, cada lista con la suya (los datos estructurados las
// marcan también). Las respuestas que no son texto plano llevan links o la pastilla «à confirmer»
export type Pregunta = { pregunta: string; respuesta: ReactNode };

// las de Yoga prénatal
const prenatalFr: Pregunta[] = [
  {
    pregunta: "Je peux faire du yoga au premier trimestre ?",
    respuesta: (
      <>
        Si ta grossesse se passe bien et que ta sage-femme ou ta gynécologue est d’accord, bouger au premier trimestre est
        possible, et si tu pratiquais déjà, tu peux continuer. Les jours de nausées ou de grande fatigue, une pratique douce
        suffit. Pour mes cours, la semaine à partir de laquelle je t’accueille est <AConfirmer />
      </>
    ),
  },
  {
    pregunta: "Il me faut un certificat médical ?",
    respuesta: "Non. Il te faut l’accord de ta sage-femme ou de ta gynécologue, mais je ne te demande aucun document.",
  },
  {
    pregunta: "Tu es sage-femme ou physiothérapeute ?",
    respuesta: "Non. Je suis professeure de yoga, enregistrée auprès de Yoga Alliance et formée en yoga pré et postnatal.",
  },
  {
    pregunta: "Et après l’accouchement ?",
    respuesta: (
      <>
        Tu peux continuer avec le{" "}
        <Link className="enlace" href="/yoga-post-partum-geneve">
          yoga post-partum
        </Link>
        , après la rééducation du périnée avec une physio.
      </>
    ),
  },
];

// las de Yoga post-partum
const postPartumFr: Pregunta[] = [
  {
    pregunta: "C’est un cours maman-bébé ? Je peux venir avec mon bébé ?",
    respuesta: "C’est encore à confirmer. Écris-moi si c’est important pour toi.",
  },
  {
    pregunta: "Je dois d’abord faire la rééducation du périnée ?",
    respuesta: "Oui, avec une physio. Elle est indispensable, et le yoga ne la remplace pas.",
  },
  {
    pregunta: "Tu proposes aussi du yoga pendant la grossesse ?",
    respuesta: (
      <>
        Oui, tout est sur la page{" "}
        <Link className="enlace" href="/yoga-prenatal-geneve">
          yoga prénatal
        </Link>
        .
      </>
    ),
  },
];

// las de Cours de yoga
const coursFr: Pregunta[] = [
  {
    pregunta: "Tu proposes du yin yoga ?",
    respuesta: (
      <>
        Je suis formée en yin yoga, en Suisse. Pour savoir s’il y aura des cours de yin, c’est encore <AConfirmer />
      </>
    ),
  },
  {
    pregunta: "Qu’est-ce que j’apporte ?",
    respuesta: (
      <>
        Une tenue dans laquelle tu te sens bien et de quoi boire. Pour le tapis, c’est <AConfirmer />
      </>
    ),
  },
];

// las mismas preguntas, en el mismo orden, en inglés y en español (borrador para revisión nativa). Los links usan
// rutaEn con el idioma del arreglo

const prenatalEn: Pregunta[] = [
  {
    pregunta: "Can I do yoga in the first trimester?",
    respuesta: (
      <>
        If your pregnancy is going well and your midwife or gynaecologist agrees, moving in the first trimester is possible,
        and if you were already practising, you can carry on. On days of nausea or great tiredness, a gentle practice is
        enough. For my classes, the week of pregnancy from which I welcome you is <AConfirmer />
      </>
    ),
  },
  {
    pregunta: "Do I need a medical certificate?",
    respuesta: "No. You need the go-ahead of your midwife or gynaecologist, but I don’t ask you for any document.",
  },
  {
    pregunta: "Are you a midwife or a physiotherapist?",
    respuesta: "No. I’m a yoga teacher, registered with Yoga Alliance and trained in prenatal and postnatal yoga.",
  },
  {
    pregunta: "And after the birth?",
    respuesta: (
      <>
        You can carry on with{" "}
        <Link className="enlace" href={rutaEn("en", "/yoga-post-partum-geneve")}>
          postnatal yoga
        </Link>
        , after pelvic floor rehab with a physio.
      </>
    ),
  },
];

const postPartumEn: Pregunta[] = [
  {
    pregunta: "Is it a mum-and-baby class? Can I come with my baby?",
    respuesta: "That’s still to be confirmed. Write to me if it matters to you.",
  },
  {
    pregunta: "Do I have to do pelvic floor rehab first?",
    respuesta: "Yes, with a physio. It’s essential, and yoga doesn’t replace it.",
  },
  {
    pregunta: "Do you also offer yoga during pregnancy?",
    respuesta: (
      <>
        Yes, it’s all on the{" "}
        <Link className="enlace" href={rutaEn("en", "/yoga-prenatal-geneve")}>
          prenatal yoga
        </Link>{" "}
        page.
      </>
    ),
  },
];

const coursEn: Pregunta[] = [
  {
    pregunta: "Do you offer yin yoga?",
    respuesta: (
      <>
        I’m trained in yin yoga, in Switzerland. As for whether there will be yin classes, it’s still <AConfirmer />
      </>
    ),
  },
  {
    pregunta: "What should I bring?",
    respuesta: (
      <>
        Clothes you feel good in and something to drink. As for the mat, it’s <AConfirmer />
      </>
    ),
  },
];

const prenatalEs: Pregunta[] = [
  {
    pregunta: "¿Puedo hacer yoga en el primer trimestre?",
    respuesta: (
      <>
        Si tu embarazo va bien y tu matrona o tu ginecóloga está de acuerdo, moverte en el primer trimestre es posible, y si
        ya practicabas, puedes seguir. Los días de náuseas o de mucho cansancio, basta con una práctica suave. Para mis
        clases, la semana de embarazo a partir de la cual te recibo está <AConfirmer />
      </>
    ),
  },
  {
    pregunta: "¿Necesito un certificado médico?",
    respuesta: "No. Necesitas el visto bueno de tu matrona o de tu ginecóloga, pero yo no te pido ningún documento.",
  },
  {
    pregunta: "¿Eres matrona o fisioterapeuta?",
    respuesta: "No. Soy profesora de yoga, registrada en Yoga Alliance y formada en yoga prenatal y posparto.",
  },
  {
    pregunta: "¿Y después del parto?",
    respuesta: (
      <>
        Puedes seguir con el{" "}
        <Link className="enlace" href={rutaEn("es", "/yoga-post-partum-geneve")}>
          yoga posparto
        </Link>
        , después de la reeducación del suelo pélvico con una fisio.
      </>
    ),
  },
];

const postPartumEs: Pregunta[] = [
  {
    pregunta: "¿Es una clase de mamá y bebé? ¿Puedo ir con mi bebé?",
    respuesta: "Todavía está por confirmar. Escríbeme si es importante para ti.",
  },
  {
    pregunta: "¿Tengo que hacer primero la reeducación del suelo pélvico?",
    respuesta: "Sí, con una fisio. Es indispensable, y el yoga no la reemplaza.",
  },
  {
    pregunta: "¿También ofreces yoga durante el embarazo?",
    respuesta: (
      <>
        Sí, todo está en la página de{" "}
        <Link className="enlace" href={rutaEn("es", "/yoga-prenatal-geneve")}>
          yoga prenatal
        </Link>
        .
      </>
    ),
  },
];

const coursEs: Pregunta[] = [
  {
    pregunta: "¿Ofreces yin yoga?",
    respuesta: (
      <>
        Tengo formación en yin yoga, en Suiza. En cuanto a si habrá clases de yin, todavía está <AConfirmer />
      </>
    ),
  },
  {
    pregunta: "¿Qué tengo que llevar?",
    respuesta: (
      <>
        Ropa con la que te sientas bien y algo para beber. En cuanto a la esterilla, está <AConfirmer />
      </>
    ),
  },
];

// por idioma
export const PREGUNTAS_PRENATAL: Record<Idioma, Pregunta[]> = { fr: prenatalFr, en: prenatalEn, es: prenatalEs };
export const PREGUNTAS_POST_PARTUM: Record<Idioma, Pregunta[]> = { fr: postPartumFr, en: postPartumEn, es: postPartumEs };
export const PREGUNTAS_COURS: Record<Idioma, Pregunta[]> = { fr: coursFr, en: coursEn, es: coursEs };
