"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import Link from "next/link";
import { CONTACTO } from "@/lib/contacto";
import { watchOnScreen } from "@/lib/on-screen";
import { rutaEn } from "@/lib/idiomas";
import { CONTACTO_PAGINA, PAGINAS } from "@/lib/navegacion";
import { useInterfaz } from "@/lib/useInterfaz";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useRuta } from "@/lib/useRuta";
import { FleurQuiRespire } from "./FleurQuiRespire";
import { IconoCorreo, IconoInstagram, IconoWhatsApp } from "./Iconos";
import { SidePlants } from "./scene/SidePlants";

const NAV = [...PAGINAS, CONTACTO_PAGINA];

// las páginas que no están en el menú: van chiquitas abajo, al lado de los legales (los textos, en la interfaz)
const SECUNDARIAS = [
  { href: "/cours-prives-yoga-geneve", clave: "privados" },
] as const;

// the band's two sides, and where the fireflies glow over each side's plants
const LADOS = ["izquierda", "derecha"] as const;
const LUCES = [
  { left: "16%", top: "14%" },
  { left: "58%", top: "-6%" },
  { left: "96%", top: "38%" },
];

const CONTACTOS = [
  { href: CONTACTO.whatsapp, texto: CONTACTO.telefono, Icono: IconoWhatsApp, afuera: true },
  { href: `mailto:${CONTACTO.email}`, texto: CONTACTO.email, Icono: IconoCorreo, afuera: false },
  { href: CONTACTO.instagram, texto: CONTACTO.instagramUsuario, Icono: IconoInstagram, afuera: true },
];

export function Pied() {
  const raiz = useRef<HTMLElement>(null);
  const { idioma } = useRuta();
  const t = useInterfaz();
  const quieto = useReducedMotion();

  useGSAP(
    () => {
      if (quieto) return;
      const q = gsap.utils.selector(raiz);
      // the fireflies glow only while the band is on screen
      const [banda] = q(".pie-banda");
      const unwatch = watchOnScreen(banda, (onScreen) => banda.classList.toggle("garden-rest", !onScreen));

      // el pie sube un poco más lento que la página, como si estuviera debajo
      gsap.fromTo(
        q(".pie-interior"),
        { yPercent: -14 },
        { yPercent: 0, ease: "none", scrollTrigger: { trigger: raiz.current, start: "top bottom", end: "top 25%", scrub: 0.6 } },
      );
      // las líneas de la navegación se dibujan una por una
      gsap.fromTo(
        q(".pie-linea"),
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: q(".pie-nav")[0], start: "top 85%", toggleActions: "play none none reverse" },
        },
      );
      // y el nombre gigante se arma letra por letra al llegar al final
      const partido = SplitText.create(q(".pie-marca")[0], { type: "chars", mask: "chars" });
      gsap.fromTo(
        partido.chars,
        { yPercent: 105 },
        {
          yPercent: 0,
          ease: "power2.out",
          stagger: 0.04,
          scrollTrigger: { trigger: q(".pie-banda")[0], start: "top bottom", end: "bottom bottom", scrub: 0.6 },
        },
      );
      // and the plants at its sides grow from their feet
      gsap.from(q(".pie-banda .story-grow"), {
        scale: 0,
        transformOrigin: "50% 100%",
        duration: 1.2,
        ease: "back.out(1.3)",
        stagger: 0.07,
        scrollTrigger: { trigger: q(".pie-banda")[0], start: "top 92%", once: true },
      });
      return () => {
        unwatch();
        partido.revert();
      };
    },
    { scope: raiz, dependencies: [quieto], revertOnUpdate: true },
  );

  return (
    <footer ref={raiz} className="relative overflow-hidden rounded-t-[2.5rem] bg-verde text-pagina lg:rounded-t-[4.5rem]">
      <div className="pie-interior">
        {/* on a computer the two sides share the menu's six rows: the name and what she teaches beside the first
            three, a way to reach her beside each of the last three, under the same lines (owner, 2026-12-04: the
            left side balanced with the right) */}
        <div className="contenedor grid gap-x-12 gap-y-10 pt-16 lg:grid-cols-12 lg:grid-rows-[repeat(6,auto)] lg:gap-y-0 lg:pt-24">
          <div className="flex flex-col gap-7 lg:col-span-5 lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:pb-8">
            <Link href={rutaEn(idioma, "/")} className="flex w-fit items-center gap-3" aria-label={t.nav.marca}>
              <FleurQuiRespire className="h-11 w-11 text-salvia" />
              <span className="titre text-[2.1rem] tracking-[0.02em]">Sofia Yoga</span>
            </Link>
            <p className="max-w-[25rem] text-[1.08rem] leading-relaxed text-balance text-pagina/85">{t.pie.descripcion}</p>
            <p className="max-w-[25rem] text-[1.08rem] text-balance text-salvia-clara">{t.pie.lema}</p>
          </div>
          <ul className="max-lg:space-y-3 lg:col-span-5 lg:col-start-1 lg:row-span-3 lg:row-start-4 lg:grid lg:grid-rows-subgrid">
            {CONTACTOS.map(({ href, texto, Icono, afuera }) => (
              <li key={href} className="relative lg:flex lg:items-center">
                {/* her side's lines are drawn by hand, the menu's are ruled: the same rows, not the same stroke */}
                <svg viewBox="0 0 400 8" preserveAspectRatio="none" className="pie-linea absolute inset-x-0 -top-1 h-2 w-full origin-left text-salvia/60 max-lg:hidden" aria-hidden="true">
                  <path d="M0 4 C 34 1.2 66 6.6 100 4 S 166 1.4 200 4 S 268 6.8 300 4 S 368 1.6 400 4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </svg>
                <a
                  href={href}
                  {...(afuera ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group inline-flex items-center gap-3 text-pagina/85 transition-colors duration-300 hover:text-pagina lg:gap-4 lg:text-[1.2rem]"
                >
                  <Icono className="h-5 w-5 text-salvia transition-transform duration-500 ease-souple group-hover:-rotate-6 lg:h-6 lg:w-6" />
                  <span>{texto}</span>
                </a>
              </li>
            ))}
          </ul>

          <nav className="pie-nav lg:col-span-7 lg:col-start-6 lg:row-span-6 lg:row-start-1 lg:grid lg:grid-rows-subgrid" aria-label={t.pie.navegacion}>
            <ul className="lg:row-span-6 lg:grid lg:grid-rows-subgrid">
              {NAV.map((enlace) => (
                <li key={enlace.href} className="relative">
                  <span className="pie-linea absolute inset-x-0 top-0 block h-px origin-left bg-pagina/20" aria-hidden="true" />
                  <Link href={rutaEn(idioma, enlace.href)} className="group flex items-center justify-between gap-6 py-4 lg:py-5">
                    <span className="titre text-[clamp(2rem,4.2vw,3.4rem)] transition-transform duration-700 ease-souple group-hover:translate-x-3">
                      {enlace.texto[idioma]}
                    </span>
                    <svg
                      viewBox="0 0 48 24"
                      className="h-6 w-12 shrink-0 text-salvia opacity-0 transition-[opacity,translate] duration-500 ease-souple group-hover:translate-x-1 group-hover:opacity-100 group-focus-visible:opacity-100"
                      aria-hidden="true"
                    >
                      <path d="M2 12 C 16 9 30 15 44 12 M36 5 L 45 12 L 36 19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="contenedor mt-14 flex flex-col items-center gap-4 border-t border-pagina/15 py-6 text-center text-[0.92rem] text-pagina/65 lg:mt-20 lg:flex-row lg:justify-between lg:text-left">
          <p>{t.pie.derechos}</p>
          {/* los legales todavía no existen: quedan como texto hasta tener sus páginas */}
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {SECUNDARIAS.map((enlace) => (
              <li key={enlace.href}>
                <Link className="enlace inline-block py-2.5 lg:py-0" href={rutaEn(idioma, enlace.href)}>
                  {t.pie[enlace.clave]}
                </Link>
              </li>
            ))}
            {t.pie.legales.map((legal) => (
              <li key={legal}>{legal}</li>
            ))}
          </ul>
        </div>

        {/* the last band: the name alone, large, in the middle, with the garden's plants at night at each side of
            it and a few fireflies over them (owner, 2026-12-04: the name only, no flower, the same in every language) */}
        <div className="pie-banda relative mt-4 overflow-hidden px-3 pb-6 lg:px-6" aria-hidden="true">
          {/* the plants stand in the footer's two bottom corners, their feet under its edge */}
          {LADOS.map((lado) => (
            <div key={lado} className={`absolute -bottom-[1.2vw] w-[14vw] ${lado === "derecha" ? "right-[0.5vw] -scale-x-100" : "left-[0.5vw]"}`}>
              <SidePlants dark className="w-full" />
              {LUCES.map((luz) => (
                <span key={luz.left} className="pie-luz absolute h-[max(4px,0.45vw)] w-[max(4px,0.45vw)] rounded-full bg-arena" style={luz} />
              ))}
            </div>
          ))}
          <p className="pie-marca titre relative text-center whitespace-nowrap text-[16.5vw] leading-[0.8] text-salvia-clara">Sofia Yoga</p>
        </div>
      </div>
    </footer>
  );
}
