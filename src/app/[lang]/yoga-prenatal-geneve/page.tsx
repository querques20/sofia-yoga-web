import type { Metadata } from "next";
import { Fragment } from "react";
import { IconoWhatsApp } from "@/components/Iconos";
import { Magnetique } from "@/components/Magnetique";
import { AConfirmer } from "@/components/pagina/AConfirmer";
import { EnteteDePage, Mano } from "@/components/pagina/EnteteDePage";
import { Embarazada } from "@/components/ilustraciones/Embarazada";
import { IlustracionQueRespira } from "@/components/pagina/IlustracionQueRespira";
import { InfosPratiques } from "@/components/pagina/InfosPratiques";
import { PedirInfos } from "@/components/pagina/PedirInfos";
import { Questions } from "@/components/pagina/Questions";
import { Souligne } from "@/components/pagina/Souligne";
import { VisualDeFlor } from "@/components/pagina/VisualDeFlor";
import { GardenScene } from "@/components/scene/GardenScene";
import { LeafCurtain } from "@/components/scene/LeafCurtain";
import { StoryPath } from "@/components/scene/StoryPath";
import { StoryStop } from "@/components/scene/StoryStop";
import { TrimesterScene, type TextosTrimesterScene } from "@/components/programme/TrimesterScene";
import { CONTACTO, enlaceWhatsApp, MENSAJES } from "@/lib/contacto";
import { idiomaActual, interfaz } from "@/lib/idioma-actual";
import type { Idioma } from "@/lib/idiomas";
import { metadatos } from "@/lib/metadatos";
import { PREGUNTAS_PRENATAL } from "@/contenido/preguntas";
import { DatosEstructurados } from "@/components/pagina/DatosEstructurados";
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
    destacado: "Si tu es enceinte et que tu as envie de bouger, oui. Nul besoin d’être fort.e ou souple, viens comme tu es :)",
    invitar: "Tu te reconnais ? Dis-moi à combien de semaines tu es, je te réponds.",
    asunto: "Yoga prénatal",
  },
  avisos: [
      {
        id: "acuerdo",
        texto: (
          <>
            Avec l’<Souligne forma="rond">accord</Souligne> de ta sage-femme ou de ta gynécologue.
          </>
        ),
        detalle: "Je ne te demande aucun document.",
      },
      {
        id: "profesion",
        texto: (
          <>
            Je ne suis pas <Souligne>physiothérapeute</Souligne>.
          </>
        ),
        detalle: "Je suis professeure de yoga, formée en yoga pré et postnatal.",
      },
      {
        id: "riesgo",
        texto: (
          <>
            En cas de placenta prævia ou de grossesse <Souligne>à risque</Souligne>, je ne peux pas t’accompagner.
          </>
        ),
      },
    ],
  // the class stop says what the home says of its class preview; the video is Sofia's to send
  cours: { titulo: "Aperçu d’un cours", texto: "Regarde à quoi ressemble un cours avant de te décider." },
  // the scene that tells the three trimesters as the page scrolls (TrimesterScene). Our lines, shortened from
  // the list that was here; provisional until Sofia sends hers. No «according to the recommendations»: her word
  escena: {
    titulo: ["Ton corps, trimestre par", "trimestre"],
    intro: [
      "Chaque grossesse est différente. Voici ce qui change souvent, et comment la pratique s’adapte.",
      "Toujours avec l’accord de ta sage-femme ou de ta gynécologue.",
    ],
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
    datos: [
      { dato: "Où", valor: <>À Genève. Le lieu est <AConfirmer /></> },
      { dato: "Quand", valor: <>Le jour et l’horaire sont <AConfirmer /></> },
      { dato: "Dès quelle semaine", valor: <AConfirmer /> },
      { dato: "Durée", valor: <AConfirmer /> },
      { dato: "Tarif", valor: <AConfirmer /> },
      { dato: "Paiement", valor: <AConfirmer /> },
      { dato: "Langue", valor: "Français" },
      { dato: "Avec qui", valor: "Sofia Costa, professeure de yoga, formée en yoga pré et postnatal" },
    ],
    nota: "Les cours ne sont pas remboursés par l’assurance complémentaire.",
    pedir: "Le lieu, l’horaire et le tarif arrivent bientôt. En attendant, écris-moi en me disant à combien de semaines tu es : je te réponds avec les détails.",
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
      destacado: "If you’re pregnant and feel like moving, yes. You don’t need to be strong or flexible, come as you are :)",
      invitar: "Sound like you? Tell me how many weeks along you are and I’ll reply.",
      asunto: "Prenatal yoga",
    },
    avisos: [
        {
          id: "acuerdo",
          texto: (
            <>
              With the <Souligne forma="rond">approval</Souligne> of your midwife or gynaecologist.
            </>
          ),
          detalle: "I don’t ask you for any documents.",
        },
        {
          id: "profesion",
          texto: (
            <>
              I’m not a <Souligne>physiotherapist</Souligne>.
            </>
          ),
          detalle: "I’m a yoga teacher, trained in pre- and postnatal yoga.",
        },
        {
          id: "riesgo",
          texto: (
            <>
              If you have placenta praevia or a <Souligne>high-risk</Souligne> pregnancy, I can’t work with you.
            </>
          ),
        },
      ],
    // the class stop says what the home says of its class preview; the video is Sofia's to send
    cours: { titulo: "Preview a class", texto: "See what a class looks like before you decide." },
    // the scene that tells the three trimesters as the page scrolls (TrimesterScene). Our lines, shortened from
    // the list that was here; provisional until Sofia sends hers. No «according to the recommendations»: her word
    escena: {
      titulo: ["Your body, trimester by", "trimester"],
      intro: [
        "Every pregnancy is different. Here is what often changes, and how the practice adapts.",
        "Always with the go-ahead of your midwife or gynaecologist.",
      ],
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
      datos: [
        { dato: "Where", valor: <>In Geneva. The venue is <AConfirmer /></> },
        { dato: "When", valor: <>The day and time are <AConfirmer /></> },
        { dato: "From which week", valor: <AConfirmer /> },
        { dato: "Duration", valor: <AConfirmer /> },
        { dato: "Price", valor: <AConfirmer /> },
        { dato: "Payment", valor: <AConfirmer /> },
        { dato: "Language", valor: "French" },
        { dato: "With whom", valor: "Sofia Costa, yoga teacher, trained in pre- and postnatal yoga" },
      ],
      nota: "The classes are not reimbursed by supplementary health insurance.",
      pedir: "The venue, time and price are coming soon. In the meantime, write to me and tell me how many weeks along you are: I’ll reply with the details.",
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
      destacado: "Si estás embarazada y tienes ganas de moverte, sí. No hace falta ser fuerte ni flexible, ven como estés :)",
      invitar: "¿Te reconoces? Dime de cuántas semanas estás y te respondo.",
      asunto: "Yoga prenatal",
    },
    avisos: [
        {
          id: "acuerdo",
          texto: (
            <>
              Con la <Souligne forma="rond">aprobación</Souligne> de tu matrona o de tu ginecóloga.
            </>
          ),
          detalle: "No te pido ningún documento.",
        },
        {
          id: "profesion",
          texto: (
            <>
              No soy <Souligne>fisioterapeuta</Souligne>.
            </>
          ),
          detalle: "Soy profesora de yoga, formada en yoga pre y posnatal.",
        },
        {
          id: "riesgo",
          texto: (
            <>
              En caso de placenta previa o de embarazo <Souligne>de riesgo</Souligne>, no puedo acompañarte.
            </>
          ),
        },
      ],
    // the class stop says what the home says of its class preview; the video is Sofia's to send
    cours: { titulo: "Mira una clase", texto: "Mira cómo es una clase antes de decidirte." },
    // the scene that tells the three trimesters as the page scrolls (TrimesterScene). Our lines, shortened from
    // the list that was here; provisional until Sofia sends hers. No «according to the recommendations»: her word
    escena: {
      titulo: ["Tu cuerpo, trimestre a", "trimestre"],
      intro: [
        "Cada embarazo es diferente. Esto es lo que suele cambiar, y cómo se adapta la práctica.",
        "Siempre con el visto bueno de tu matrona o de tu ginecóloga.",
      ],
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
      datos: [
        { dato: "Dónde", valor: <>En Ginebra. El lugar está <AConfirmer /></> },
        { dato: "Cuándo", valor: <>El día y el horario están <AConfirmer /></> },
        { dato: "Desde qué semana", valor: <AConfirmer /> },
        { dato: "Duración", valor: <AConfirmer /> },
        { dato: "Tarifa", valor: <AConfirmer /> },
        { dato: "Pago", valor: <AConfirmer /> },
        { dato: "Idioma", valor: "Francés" },
        { dato: "Con quién", valor: "Sofia Costa, profesora de yoga, formada en yoga pre y posnatal" },
      ],
      nota: "Las clases no las reembolsa el seguro complementario.",
      pedir: "El lugar, el horario y la tarifa llegarán pronto. Mientras tanto, escríbeme diciéndome de cuántas semanas estás: te respondo con los detalles.",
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

      <StoryPath>
        <StoryStop id="pour-qui" quiet>
          <h2 className="titre text-[clamp(2.3rem,4.8vw,3.8rem)]">{t.pourQui.titulo}</h2>
          <p className="story-say entra mt-6 text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.25]">{t.pourQui.destacado}</p>
          <ul className="story-then entra mt-9 max-w-[34rem] space-y-3 text-[1.05rem] leading-relaxed">
            {t.avisos.map((aviso) => (
              <li key={aviso.id}>
                {aviso.texto} {aviso.detalle && <span className="opacity-75">{aviso.detalle}</span>}
              </li>
            ))}
          </ul>
          <div className="story-then entra mt-9">
            <p className="text-[1.15rem] leading-relaxed font-bold">{t.pourQui.invitar}</p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
              <Magnetique>
                <a className="boton" href={enlaceWhatsApp(MENSAJES[idioma].prenatal)} target="_blank" rel="noopener noreferrer">
                  <IconoWhatsApp className="h-5 w-5" />
                  {ui.escribirWhatsApp}
                </a>
              </Magnetique>
              <a className="enlace" href={`mailto:${CONTACTO.email}?subject=${encodeURIComponent(t.pourQui.asunto)}`}>
                {ui.porMail}
              </a>
            </div>
          </div>
        </StoryStop>

        <StoryStop id="cours" flip visual={<VisualDeFlor esterilla className="mx-auto w-[min(62vw,23rem)]" />}>
          <h2 className="titre text-[clamp(2.3rem,4.8vw,3.8rem)]">{t.cours.titulo}</h2>
          <p className="story-say entra mt-5 text-[clamp(1.45rem,2.3vw,1.9rem)] leading-[1.25]">{t.cours.texto}</p>
          <p className="story-then entra mt-6">
            <AConfirmer />
          </p>
        </StoryStop>

        {/* the trimesters' card is a band of its own: the path goes behind it and comes out under it */}
        <div data-stop className="pt-[clamp(4rem,9vw,6rem)] pb-[clamp(4rem,9vw,6rem)]">
          <TrimesterScene id="trimestres" t={t.escena} />
        </div>
        <div data-stop>
          <InfosPratiques id="infos" datos={t.infos.datos} nota={t.infos.nota}>
            <PedirInfos mensaje={MENSAJES[idioma].prenatal} texto={t.infos.pedir} />
          </InfosPratiques>
        </div>
      </StoryPath>
      <Questions preguntas={PREGUNTAS_PRENATAL[idioma]} />
    </main>
  );
}
