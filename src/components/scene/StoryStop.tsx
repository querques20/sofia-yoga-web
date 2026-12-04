import type { ReactNode } from "react";

/**
 * A stop of the prenatal page's story: its words, centred on the page. `StoryArrival` plays its arrival: the
 * sentence marked `story-say` rises, what is marked `story-then` follows
 */
export function StoryStop({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section id={id} data-stop className="scroll-mt-24 pt-[clamp(1rem,4vw,3rem)] pb-[clamp(5rem,12vw,9rem)]">
      <div className="mx-auto flex max-w-[74rem] flex-col items-center px-6 text-center">{children}</div>
    </section>
  );
}
