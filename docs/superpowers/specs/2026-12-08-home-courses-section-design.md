# The Home's courses section: her three practices after the cover

**Date:** 2026-12-08 · **Status:** approach picked by Facundo («sigamos con la A»), built on the branch
`home/drop-trimester-card`. Sofia has not seen it.

## Why

- The trimester card left the Home on 2026-12-08: the prenatal page tells the same scene, and the site is not to
  look prenatal-only (Sofia, 2026-12-01).
- Facundo's ask: a courses section in that slot, in the language of the Home's first three sections, earthy, and
  still clearly a yoga site.
- The Contexto maestro (v2, 2026-10-09): she teaches vinyasa, yoga flow, dynamic yoga and pre and postnatal yoga,
  in a group, in private or in the park; places, times and prices are to confirm; her brief asks for «sencillo,
  sin mucho dibujo, no genérico de sitio de yoga».
- Comparables: 9 of 13 home pages show the offer as 2 to 6 blocks named by who they are for or what they are
  (`docs/research/2026-11-16-home-sitemap-comparables.md`).

## Goals, non-goals

- Goals: the whole offer at a glance, one way into each practice, no photos (the photos are the hero's), texts in
  French, English and Spanish, and a page that works with reduced motion and without script.
- Non-goals: group, private and park as items of their own (they stay on «Par où commencer ?»'s classes row, as
  held on 2026-11-16) and the workshops (the hero's door and «Par où commencer ?»'s line); prices, places and
  times (to confirm); the online programme (off the site until Sofia validates it).

## Approaches considered

- **A, picked.** Three drawn cards on the cream page, in «Par où commencer ?»'s language: a title with a
  handwritten word, one line, then three cards, each a sand frame holding the practice's drawing, when it is for,
  the name, one sentence and the outlined pill; the rows come in one after the other with their line drawing
  from the left, and the drawings breathe. Everything is seen at once and nothing is pinned.
- **B.** The dark pinned card of 2026-12-02 (`PracticesScene`, in git history), telling the three practices one
  by one with the drawing changing. Dropped: it pins the second screen again, which is what pushed the first
  class button to the eighth screen (`docs/research/2026-11-24-testimonials-and-closing.md`), and a pinned card
  had just left this slot.
- **C.** A running strip of cards, as the testimonials. Dropped: a primary offer that moves hides half of itself
  on a phone, and repeats the closing band's motif.

## The design

- `src/components/home/Courses.tsx` (a server component inside `RiseIn`); its texts live in
  `src/app/[lang]/page.tsx` under `pratiques`, in the three languages.
- The drawings are the class pages' own (`ilustraciones/Embarazada`, `Posparto`, `Guerrier`) through
  `IlustracionQueRespira`, which gains `entrance="scroll"`: the entrance plays when the drawing comes on screen,
  where a page header's plays when the curtain opens.
- Each card is one link: the pill, stretched over the card; the frame turns light sage under the pointer.
- A phone shows the frame beside the name, then the sentence and the pill under both; a computer, three columns.
- Copy: Mateo's provisional title and line of 2026-12-02 («Un yoga pour chaque moment»); each sentence re-cut
  from its page's own lines. Sofia's words replace them when they come.

## Left to the builder

- The frame's proportions and the drawings' size inside it, judged on the rendered page at 1440 × 900 and
  390 × 844.
