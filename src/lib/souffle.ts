"use client";

import { gsap } from "@/lib/gsap";
import { watchOnScreen } from "@/lib/on-screen";

// la respiración que marca el ritmo de la web: 4 s para inspirar y 6 s para expirar
export const INSPIRAR = 4;
export const EXPIRAR = 6;

export type Fase = "inspire" | "expire";
type Oyente = (valor: number, fase: Fase) => void;
// a listener rests while what it moves is off screen (on-screen.ts)
type Inscripto = { oyente: Oyente; onScreen: boolean };

const estado = { v: 0 };
const oyentes = new Set<Inscripto>();
let fase: Fase = "inspire";
let anterior = 0;
let ciclo: gsap.core.Timeline | null = null;
let aMano: gsap.core.Tween | null = null;

function avisar() {
  if (estado.v > anterior + 0.0001) fase = "inspire";
  else if (estado.v < anterior - 0.0001) fase = "expire";
  anterior = estado.v;
  oyentes.forEach((inscripto) => {
    if (inscripto.onScreen) inscripto.oyente(estado.v, fase);
  });
}

// The cycle is slow (ten seconds): told thirty times a second it draws the same pixels as on every frame, for
// half the work on a 60 Hz screen and an eighth on a 240 Hz one. A breath taken by hand is told on every frame
const PASO = 1000 / 30;
let ultimoAviso = 0;

function avisarElCiclo() {
  const ahora = performance.now();
  if (ahora - ultimoAviso < PASO - 2) return;
  ultimoAviso = ahora;
  avisar();
}

function arrancarCiclo() {
  ciclo?.kill();
  ciclo = gsap
    .timeline({ repeat: -1, onUpdate: avisarElCiclo })
    .to(estado, { v: 1, duration: INSPIRAR, ease: "sine.inOut" })
    .to(estado, { v: 0, duration: EXPIRAR, ease: "sine.inOut" });
}

/**
 * se suscribe a la respiración: recibe un valor de 0 (pulmones vacíos) a 1 (llenos).
 * `where` is the element the listener moves, or the one that holds it: the listener is only called while it
 * is on screen, and once more, with the breath as it is, each time it comes back. Without it the
 * listener is called on every frame, wherever the page is
 */
export function escucharSouffle(oyente: Oyente, where?: Element | null) {
  const inscripto: Inscripto = { oyente, onScreen: !where };
  oyentes.add(inscripto);
  if (!ciclo && !aMano) arrancarCiclo();
  oyente(estado.v, fase);
  const stopWatching = where
    ? watchOnScreen(where, (onScreen) => {
        inscripto.onScreen = onScreen;
        if (onScreen) oyente(estado.v, fase);
      })
    : null;
  return () => {
    stopWatching?.();
    oyentes.delete(inscripto);
    if (oyentes.size === 0) {
      ciclo?.kill();
      ciclo = null;
      aMano?.kill();
      aMano = null;
    }
  };
}

/** mientras se mantiene apretado: inspira a su ritmo, desde donde esté */
export function inspirarAMano() {
  ciclo?.kill();
  ciclo = null;
  aMano?.kill();
  aMano = gsap.to(estado, {
    v: 1,
    duration: Math.max(0.8, INSPIRAR * (1 - estado.v)),
    ease: "sine.out",
    onUpdate: avisar,
  });
}

/** al soltar: expira tranquilo y después vuelve el ciclo solo */
export function expirarAMano(alTerminar?: () => void) {
  aMano?.kill();
  aMano = gsap.to(estado, {
    v: 0,
    duration: Math.max(1, EXPIRAR * estado.v),
    ease: "sine.inOut",
    onUpdate: avisar,
    onComplete: () => {
      aMano = null;
      alTerminar?.();
      if (oyentes.size) arrancarCiclo();
    },
  });
}

/** a breath something can listen to: the site's (`SOUFFLE`) or one of its own (`respiracionPropia`) */
export type Respiracion = { escuchar: (oyente: Oyente, where?: Element | null) => () => void };

/** the site's breath, as something a component can be handed */
export const SOUFFLE: Respiracion = { escuchar: escucharSouffle };

/**
 * A breath of its own, `ritmo` times as quick as the site's and of the same shape: in for INSPIRAR / ritmo seconds,
 * out for EXPIRAR / ritmo. For what has to move quicker than the site breathes without hurrying everything else
 * that breathes with it (the classes page's sun salutation: Facundo, 2026-12-08, «un poco más rápido»). Its
 * listeners share it, so they stay together, it tells them thirty times a second as the site's does, and it rests
 * while none of them is on screen. It starts with its first listener and stops with its last
 */
export function respiracionPropia(ritmo: number): Respiracion {
  const propio = { v: 0 };
  const suyos = new Set<Inscripto>();
  let suFase: Fase = "inspire";
  let suAnterior = 0;
  let suUltimo = 0;
  let suCiclo: gsap.core.Timeline | null = null;

  const contar = () => {
    const ahora = performance.now();
    if (ahora - suUltimo < PASO - 2) return;
    suUltimo = ahora;
    if (propio.v > suAnterior + 0.0001) suFase = "inspire";
    else if (propio.v < suAnterior - 0.0001) suFase = "expire";
    suAnterior = propio.v;
    suyos.forEach((inscripto) => {
      if (inscripto.onScreen) inscripto.oyente(propio.v, suFase);
    });
  };
  const alguienMira = () => Array.from(suyos).some((inscripto) => inscripto.onScreen);
  const acomodar = () => suCiclo?.paused(!alguienMira());

  return {
    escuchar(oyente, where) {
      const inscripto: Inscripto = { oyente, onScreen: !where };
      suyos.add(inscripto);
      suCiclo ??= gsap
        .timeline({ repeat: -1, onUpdate: contar })
        .to(propio, { v: 1, duration: INSPIRAR / ritmo, ease: "sine.inOut" })
        .to(propio, { v: 0, duration: EXPIRAR / ritmo, ease: "sine.inOut" });
      acomodar();
      oyente(propio.v, suFase);
      const stopWatching = where
        ? watchOnScreen(where, (onScreen) => {
            inscripto.onScreen = onScreen;
            acomodar();
            if (onScreen) oyente(propio.v, suFase);
          })
        : null;
      return () => {
        stopWatching?.();
        suyos.delete(inscripto);
        if (suyos.size) return acomodar();
        suCiclo?.kill();
        suCiclo = null;
      };
    },
  };
}
