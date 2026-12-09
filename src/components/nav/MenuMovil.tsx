"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { backToTopIfCurrent, cutToSectionIfHere } from "@/lib/back-to-top";
import { CONTACTO } from "@/lib/contacto";
import { gsap, useGSAP } from "@/lib/gsap";
import { rutaEn } from "@/lib/idiomas";
import { lenisActual } from "@/lib/lenis";
import { CONTACTO_PAGINA, esActual, PAGINAS } from "@/lib/navegacion";
import { useInterfaz } from "@/lib/useInterfaz";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useRuta } from "@/lib/useRuta";
import { FleurQuiRespire } from "../FleurQuiRespire";
import { PUERTAS } from "../hero/puertas";
import { SelectorDeIdioma } from "../idioma/SelectorDeIdioma";

/** el menú del celular: el botón es una islita y abre un panel verde a pantalla completa, como en ED */
export function MenuMovil() {
  const { idioma, ruta } = useRuta();
  const t = useInterfaz();
  const hoja = useRef<HTMLDialogElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const [abierto, setAbierto] = useState(false);
  // `ruta` is the French route, the same in every language, so a language change only shows in the public URL
  const url = rutaEn(idioma, ruta);
  const [urlPrevia, setUrlPrevia] = useState(url);
  const quieto = useReducedMotion();
  // si se cerró con la cruz o con Escape, el foco vuelve al botón (si se cerró porque cambió la página, no)
  const devolverFoco = useRef(false);

  // The menu closes itself when the page or the language changes. Next keeps the previous language's layout hidden
  // (Activity) with its state, so a menu left open here would still be open on coming back to that language
  if (url !== urlPrevia) {
    setUrlPrevia(url);
    setAbierto(false);
  }

  useGSAP(
    () => {
      const el = hoja.current;
      if (!el) return;
      const dura = quieto ? 0 : 1;
      const lenis = lenisActual();
      if (abierto) {
        lenis?.stop();
        gsap.set(el, { visibility: "visible" });
        gsap.fromTo(el, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7 * dura, ease: "power3.inOut" });
        gsap.fromTo(
          el.querySelectorAll(".menu-item"),
          { yPercent: 70, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.6 * dura, stagger: 0.06 * dura, delay: 0.25 * dura, ease: "power3.out" },
        );
        el.querySelector<HTMLElement>(".menu-item a")?.focus({ preventScroll: true });
      } else {
        lenis?.start();
        gsap.to(el, {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.55 * dura,
          ease: "power3.inOut",
          onComplete: () => gsap.set(el, { visibility: "hidden" }),
        });
      }
    },
    { dependencies: [abierto, quieto] },
  );

  // mientras el menú está abierto, todo lo de atrás queda inerte: ni el teclado, ni el buscador del navegador,
  // ni un lector de pantalla llegan ahí. Al cerrarse se libera, y recién entonces el foco puede volver al botón
  useEffect(() => {
    if (!abierto) return;
    const atras = [...document.querySelectorAll<HTMLElement>("#contenido, footer, [data-fuera-del-menu]")];
    const botonMenu = boton.current;
    atras.forEach((el) => (el.inert = true));
    return () => {
      atras.forEach((el) => (el.inert = false));
      if (devolverFoco.current) {
        devolverFoco.current = false;
        botonMenu?.focus();
      }
    };
  }, [abierto]);

  // con el menú abierto: Escape lo cierra, y Tab da la vuelta adentro del panel (no se escapa a lo de atrás)
  useEffect(() => {
    if (!abierto) return;
    const conTeclado = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        devolverFoco.current = true;
        setAbierto(false);
        return;
      }
      if (e.key !== "Tab" || !hoja.current) return;
      const enfocables = hoja.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      const primero = enfocables[0];
      const ultimo = enfocables[enfocables.length - 1];
      if (e.shiftKey && document.activeElement === primero) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primero.focus();
      }
    };
    window.addEventListener("keydown", conTeclado);
    return () => window.removeEventListener("keydown", conTeclado);
  }, [abierto]);

  return (
    <>
      <button
        ref={boton}
        type="button"
        data-fuera-del-menu
        aria-expanded={abierto}
        aria-controls="menu-movil"
        aria-label={t.nav.abrirMenu}
        onClick={() => setAbierto(true)}
        className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-3xl border border-verde/10 bg-pagina shadow-[0_8px_24px_-12px_rgba(57,70,58,0.45)] transition-colors hover:bg-salvia-clara lg:hidden"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">
          <path d="M5 9 C 9 8 15 10 19 9" />
          <path d="M5 15 C 9 14 15 16 19 15" />
        </svg>
      </button>

      {/* Not showModal(): the top layer would sit above the language curtain (Entrada, z-[70]). That is why the
          focus trap, Escape and the inert background stay in the effects above. `flex` keeps it painted while
          the closing animation runs, after `open` is gone */}
      <dialog
        id="menu-movil"
        ref={hoja}
        open={abierto}
        aria-modal="true"
        aria-label={t.nav.menu}
        className="invisible fixed inset-0 z-[60] flex h-auto w-auto flex-col bg-verde px-5 pb-10 text-pagina lg:hidden"
        style={{ clipPath: "inset(0% 0% 100% 0%)" }}
      >
        <div className="flex h-[5rem] items-center justify-between">
          <span className="flex items-center gap-2.5">
            <FleurQuiRespire className="h-9 w-9 text-salvia" />
            <span className="titre text-[1.45rem] tracking-[0.02em]">Sofia Yoga</span>
          </span>
          <button
            type="button"
            aria-label={t.nav.cerrarMenu}
            onClick={() => {
              devolverFoco.current = true;
              setAbierto(false);
            }}
            className="inline-flex h-12 w-12 items-center justify-center rounded-3xl border border-pagina/20 transition-colors hover:bg-pagina/10"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">
              <path d="M7 7 L 17 17 M17 7 L 7 17" />
            </svg>
          </button>
        </div>
        <ul className="mt-8 flex flex-col">
          {[{ href: "/", texto: t.nav.inicio, submenu: undefined }, ...PAGINAS.map((p) => ({ href: p.href, texto: p.texto[idioma], submenu: p.submenu }))].map((pagina) => (
            <li key={pagina.href} className="menu-item overflow-hidden border-t border-pagina/15">
              <Link
                href={rutaEn(idioma, pagina.href)}
                onClick={(e) => {
                  setAbierto(false);
                  backToTopIfCurrent(ruta === pagina.href)(e);
                }}
                aria-current={pagina.href === "/" ? (ruta === "/" ? "page" : undefined) : esActual(ruta, pagina.href) ? "page" : undefined}
                className="titre block py-3 text-[2.4rem] aria-[current=page]:text-salvia"
              >
                {pagina.texto}
              </Link>
              {/* the ways to take a class, under Classes as in the sitemap: the same three as the desktop submenu */}
              {pagina.submenu ? (
                <ul className="flex flex-wrap gap-x-5 gap-y-1 pb-3.5 text-[1.02rem] font-bold text-pagina/80">
                  {pagina.submenu.map((clase) => {
                    const puerta = PUERTAS.find((p) => p.clave === clase.clave);
                    if (!puerta) return null;
                    const aqui = ruta === puerta.ruta;
                    return (
                      <li key={clase.clave}>
                        <Link
                          href={rutaEn(idioma, puerta.ruta) + (puerta.ancla ? `#${puerta.ancla}` : "")}
                          aria-current={aqui && !puerta.ancla ? "page" : undefined}
                          onClick={(e) => {
                            setAbierto(false);
                            if (puerta.ancla) cutToSectionIfHere(aqui, puerta.ancla)(e);
                            else backToTopIfCurrent(aqui)(e);
                          }}
                          className="flex min-h-11 items-center aria-[current=page]:text-salvia"
                        >
                          {clase.texto[idioma]}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
        <div className="menu-item mt-auto flex flex-col gap-5">
          <SelectorDeIdioma variante="menu" />
          <Link
            href={rutaEn(idioma, CONTACTO_PAGINA.href)}
            onClick={(e) => {
              setAbierto(false);
              backToTopIfCurrent(ruta === CONTACTO_PAGINA.href)(e);
            }}
            className="boton w-fit"
          >
            {CONTACTO_PAGINA.texto[idioma]}
          </Link>
          <p className="text-[0.98rem] text-pagina/75">
            {CONTACTO.telefono} · {CONTACTO.instagramUsuario}
          </p>
        </div>
      </dialog>
    </>
  );
}
