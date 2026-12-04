/**
 * One of the frame's two texts: what changes in the body (the sage shape) or how the practice adapts (the blue
 * one). The shape and its label stay; the three trimesters' lines lie in one cell and the scene shows one at a
 * time (`.marco-pila`, globals.css). Where nothing moves they are a list, and each line says its trimester.
 * On a computer the two stand at the picture's sides, each in a box on the dark card (owner, 2026-12-04:
 * «que no sea tanto texto al aire»).
 * Two overlapping ellipses, never a circle. Hidden from a screen reader: the trimester list reads the lines
 */
type Props = {
  clase: string;
  color: string;
  etiqueta: string;
  pila: string;
  lineas: { cual: React.ReactNode; texto: string }[];
  /** where it goes in the card on a computer (ThreeSteps' grid) */
  className?: string;
};

export function Parte({ clase, color, etiqueta, pila, lineas, className = "" }: Props) {
  return (
    // on a computer: a box of its own on the card, its shape large over its name, the name as a title, the
    // line under it, all centred
    <div aria-hidden="true" className={`lg:flex lg:flex-col lg:items-center lg:rounded-[1.75rem] lg:bg-pagina/10 lg:px-[clamp(1.25rem,2vw,2rem)] lg:py-[clamp(1.5rem,4.5svh,2.5rem)] lg:text-center ${className}`}>
      <p className="flex items-center gap-2.5 lg:flex-col lg:gap-[clamp(0.6rem,1.8svh,1rem)]">
        <svg viewBox="0 0 60 50" className="h-6 w-7 shrink-0 overflow-visible lg:h-[clamp(2.25rem,6svh,3.25rem)] lg:w-[clamp(2.7rem,7.2svh,3.9rem)]" aria-hidden="true">
          <g className={clase} fill={color}>
            <ellipse cx="30" cy="24" rx="22" ry="17" transform="rotate(-16 30 24)" />
            <ellipse cx="36" cy="30" rx="15" ry="12" transform="rotate(28 36 30)" />
          </g>
        </svg>
        <span className="text-[0.8rem] font-bold tracking-[0.08em] uppercase lg:font-[family-name:var(--font-display)] lg:text-[clamp(1.5rem,3.8svh,2.1rem)] lg:leading-none lg:tracking-normal">{etiqueta}</span>
      </p>
      <div className={`marco-pila ${pila} mt-1.5 text-[0.95rem] leading-snug lg:mt-[clamp(0.6rem,1.8svh,1rem)] lg:text-[clamp(1rem,min(2.5svh,1.4vw),1.25rem)] lg:leading-normal lg:text-pagina/85`}>
        {lineas.map((linea) => (
          <p key={linea.texto}>
            <span className="marco-cual">{linea.cual}</span>
            {linea.texto}
          </p>
        ))}
      </div>
    </div>
  );
}
