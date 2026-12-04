import type { ReactNode } from "react";

type Props = {
  id: string;
  /** what the stop says: a title, one sentence (`story-say`), and what follows it (`story-then`) */
  children: ReactNode;
  /** its drawing, on the other side of the path */
  visual?: ReactNode;
  /** the text goes to the right of the path and the drawing to the left (on a computer) */
  flip?: boolean;
  /** a stop with nothing but its words, centred: the path leaves it alone and goes on under it */
  quiet?: boolean;
};

/**
 * One stop of the path (`StoryPath`): the text on one side of it and the drawing on the other, turn about, so the
 * page stays balanced on its middle. On a phone the path runs down the left edge and the stop keeps clear of it
 */
export function StoryStop({ id, children, visual, flip = false, quiet = false }: Props) {
  if (quiet) {
    return (
      <section id={id} data-stop="quiet" className="scroll-mt-24 pt-[clamp(1rem,4vw,3rem)] pb-[clamp(5rem,12vw,9rem)]">
        <div className="mx-auto flex max-w-[44rem] flex-col items-center px-6 text-center">{children}</div>
      </section>
    );
  }
  return (
    <section id={id} data-stop className="scroll-mt-24 py-[clamp(4.5rem,11vw,8.5rem)]">
      <div className="contenedor grid items-center gap-10 pl-16 lg:grid-cols-2 lg:gap-x-[10rem] lg:pl-10">
        <div className={flip ? "lg:order-2" : ""}>{children}</div>
        {visual && <div>{visual}</div>}
      </div>
    </section>
  );
}
