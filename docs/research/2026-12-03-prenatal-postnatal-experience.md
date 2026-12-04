# Prenatal and postnatal as an experience: which way to build the two pages?

**Date:** 2026-12-03 · **Asked by:** Mateo · **Read at:** `feat/menu-prenatal-postnatal` over `af8470a`
· **Builds on:** `2026-11-24-home-pregnancy-scene-content.md`, `2026-11-16-home-sitemap-comparables.md`

The question, as a decision: the prenatal and postnatal pages are to become a drawn, interactive experience with
few words, and the passage from one to the other is to be animated. Which structure carries that, and which
references do we follow?

The asks it answers, in their words. Sofia (2026-12-01): simple, earthy, an experience, few words, not a lesson;
she writes the texts. Mateo (2026-12-03): «muy interactivo, muy visual… literal, como un dibujo», the passage
between the two pages «por animación», «algo más manual», and the research deeper than a short list.

Tags: `tested` (a command run here), `read` (the source read in full), `snippet`, `inferred`.

The board with every picture is outside the repository: `~/Pictures/sofia-yoga/references/index.html`.
The lists and the raw figures are in `2026-12-03-prenatal-postnatal-experience/`. The three scripts stay on the
machine that ran them (`~/.cache/sofia-yoga-check/research/`): the repository's gate reads every file, and a
script that drives a browser and ImageMagick from its arguments does not pass it.

## Recommendation

One pinned stage per page: the woman stays in the centre, each scroll step changes her, one sentence per step,
and the last step of prenatal turns her into the mother with the baby and lands on postnatal. From Stay Veluwe
take the hand-made surface and the small things that answer to a touch. Firmness: high on the structure (it is
measured, and the site already has the engine); medium on the hand-made surface, which depends on new artwork.

## Options

- **A · The stage (recommended).** Story of Love's structure. One stage held on screen, the drawing changes with
  the scroll, one sentence at a time. `ThreeSteps` and `TrimesterScene` already do this; both women share one
  `0 0 400 520` viewBox and their parts, so one can morph into the other (`MorphSVGPlugin` is registered).
  New work: the postnatal steps and the passage.
- **B · The painted scene.** Stay Veluwe's structure. Each page is a painted place to move through, with things
  to touch. The earthiest; it needs new painted artwork with texture, drawn by hand.
- **C · The stage, hand-made.** A's structure with B's surface: paper grain, painted leaves between sections, the
  breath and a flower that answer to a touch. A first, the surface as the drawings arrive.

## What was measured

Method: `scan.mjs` opens one page at a time in headless Chrome at 1440 × 900 with the GPU off, counts what the
page holds, takes a frame at each stop down the page, then the first screen at 390 × 844. `strips.py` lays the
frames out as contact sheets, and every sheet was read by eye. `dom.mjs` then walks one page step by step and
prints each fixed, sticky, transformed or faded block with its box, transform and opacity, plus the running
animations with duration and easing.

### Our pages against the field

| Page | Words | Screens | Words per screen | Words on the first phone screen |
| --- | --- | --- | --- | --- |
| Sofia prenatal | 1,124 | 11.1 | 101 | 92 |
| Sofia postnatal | 1,042 | 12.5 | 83 | 84 |
| 68 peer pages, median | 729.5 | 5.25 | 125 | — |
| Blandina (a yoga teacher's manifesto) | 375 | 26.4 | 14 | 56 |
| Story of Love | 110 | 12 | 9 | 221 (menus and hidden text counted) |
| Stay Veluwe | 56 | 7.1 | 8 | 8 |
| Every Last Drop | 63 | 83 | 0.8 | 7 |

[tested · `node scan.mjs <list>.json <dir> 9 900` · 2026-12-03 · author]

The pages that read as an experience carry about ten times fewer words per screen than ours. Ours sit near the
ordinary prenatal page. [inferred from the table]

### The 68 prenatal and postnatal pages (`peers.json`)

Yoga teachers and studios, perinatal centres and a few maternity brands, in CH, FR, BE, UK, US, ES and Latin
America. 36 put both subjects on one page, 16 are prenatal only, 16 postnatal only; 4 sites have a separate page
for each.

- Words: min 93, quartiles 414 / 729.5 / 1,025, max 4,120. [tested]
- A large inline SVG 4/68, a video 1/68, a canvas 0/68, a WhatsApp link 7/68, a questions block 18/68, a form
  29/68. [tested]
- By eye, over the 8 contact sheets: about 60 are led by a photo; a drawn figure leads 2 (Oona, Bloom Yoga
  Bristol); about 6 use small drawn accents (Bulle Natale, Small Yoga Pilates Lyon, Atelier Yoga Uccle, Yoga
  Nacer, OMAMA, Mother Nurture Yoga); a drawing that moves or answers: 0. [read · the sheets · 2026-12-03]

Nobody in this field does what is being discussed. A drawn, scrolled page would be alone among them.

### The 63 illustrated interactive sites (`craft.json`)

Collected from Awwwards, FWA, CSS Design Awards and Godly listings by a helper, 34 of them marked
`unconfirmed-visual`. 59 opened. 21 of the 59 show one screen or less to the script: a loading screen, an
«enter» button or a WebGL error, because the script does not click and runs without 3D. Read by eye, most of
the rest are loud (Lil Frog, Visite Amazonia, Andre Font), corporate (Headspace, Wysa, Flo, Clue) or agency
showreels. The calm, hand-made ones are the three below.

### The three kept

**Story of Love** · https://story-of-love-ginita.pages.dev/ · an artist's book

- One `div.story-stage` is sticky at `[0,0 1440x900]` for the whole 10,800 px page. [tested · `dom.mjs`]
- The walk in is a scale on one block: `div.story-museum` goes 0.7 → 1.11 → 3.06 → 3.8 over the first 1,500 px
  while its opacity goes 0.25 → 0.82 → 0.11 → 0, and the two gate leaves turn on a 3D matrix (they open).
  The curtain moves up 157 px and fades to 0.3 in the first 500 px. [tested]
- Idle life: `galaxy-breathe` CSS loops of 5, 6, 7 and 8 s, linear, infinite; 47 to 50 running animations at
  every stop. [tested]
- Past 4,253 px the page stops scrolling and each wheel turn plays a timed change of room: `transform` 1,900 ms
  `cubic-bezier(0.42, 0, 0.18, 1)`, with 160 ms linear fades. [tested]
- Plain scripts (`experience.js`, `love-trailer.js`…), no animation library found. [read · the script list]

**Stay Veluwe** · https://stayveluwe.com/ · nature cabins

- 56 words in 7.1 screens; 8 words on the first phone screen, under the painting. [tested]
- The scene is layered pictures (`hero__plane` sky, landscape, edge), a night composite on a canvas, and 12 small
  videos; `day-night.js`, `painting-opening.js`, `transition.js`, `alpha-video.js` name the parts. [tested]
- Entering plays 1,240 ms `cubic-bezier(0.445, 0.05, 0.55, 0.95)`; the pond's loops run 2.8 to 4.8 s. [tested]
- A painted band of leaves (`section-divider.foliage-transition`, 950 px tall) closes one section and opens the
  next; the pond has speech bubbles and a «Shake tree» button. [tested for the block, read for the controls]
- The page scrolls normally: the scenes are not pinned. The experience comes from the artwork and the touchable
  things, not from scroll tricks. [tested]

**Every Last Drop** · https://everylastdrop.co.uk · a water charity

- One fixed `div.container` at `[0,0 1440x900]` for 74,900 px of scroll; scenes slide inside it; 63 words.
  [tested]
- Runs on skrollr (2013) and jQuery; the phone view is the desktop scene cropped. [tested]
- Kept for the idea only: one character in the centre while the day changes around him.

## Second round: does it hold on a phone, and for our amount of text?

- Phone: Veluwe and Story of Love open with the drawing and a title (Veluwe: 8 words). Ours open with 84
  to 92 words and the drawing starts under the fold. Every Last Drop is not adapted. So the stage must be built
  for the phone first: the drawing on top, the sentence under it. [tested · the 390 × 844 captures]
- Text: at Story of Love's 9 words per screen, a 12-screen stage holds about 110 words. Our pages hold over
  1,000. The stage cannot carry today's text: practical information (places, prices, what to bring) and the
  questions stay below it as a plain block, and the rest is cut or rewritten by Sofia. [inferred]

## Third round (2026-12-04): the title block, and what the two pages should hold

Mateo picked Stay Veluwe's opening; it is built (`src/components/scene/GardenScene.tsx`). Two questions followed.

### A centred title in three languages

- Stay Veluwe's title is two lines of exactly the same width, 495 px at 1440: «VELUWE» at 149.8 px and «NATURE
  CABINS» at 59.9 px, 40 % of it. One button under it, 44 px below, 295 × 103 px. [tested · `measure.mjs` on
  stayveluwe.com · 2026-12-04]
- Our titles broke as one long line over a single word: line 1 was 2.2 to 3.0 times line 2 in the six pages
  (596/247 px for «YOGA prénatal À / GENÈVE»). Broken by sense in two lines («YOGA prénatal / À GENÈVE»,
  «Prenatal YOGA / IN GENEVA», «YOGA prenatal / EN GINEBRA») the ratio is 1.3 to 2.1, and the title lines and
  the button share one centre axis at 1440 and at 390 in the six pages. [tested · `sym.sh` · 2026-12-04]
- "Centered text is acceptable when used for short phrases or titles"; "use the hard line break so your lines
  start in sensible places". [read by a fetch agent · practicaltypography.com/centered-text.html · 2026-12-04]
- `text-wrap: balance` "best balances the number of characters on each line", for six lines or fewer in
  Chromium. Not used: a hand-set break also keeps the preposition with the city. [read by a fetch agent ·
  developer.mozilla.org/en-US/docs/Web/CSS/text-wrap · 2026-12-04]
- "People have difficulty picking out the clickable elements when similar-looking items compete with each
  other." The header went from a button, a link and a second pill («Respire avec moi») to one button. [read by
  a fetch agent · nngroup.com/articles/clickable-elements · 2026-12-04]

### What the peer pages hold

The headings (h1 to h3) of the 68 pages, read from the HTML each server sends and sorted by keyword in French,
English, Spanish and German (`peers-headings.jsonl`). 56 pages gave three headings or more; the median page has
11. A subject counts once per page. It reads headings only: a price inside a paragraph is not seen.
[tested · `headings.py` · 2026-12-04]

| A heading about | Of 56 | Prenatal pages (14) | Postnatal pages (13) |
| --- | --- | --- | --- |
| Coming with the baby | 25 | 1 | 12 |
| Where | 22 | 5 | 5 |
| Booking or a trial class | 18 | 5 | 4 |
| Birth and breathing | 15 | 2 | 4 |
| Benefits, why | 14 | 2 | 9 |
| Questions | 12 | 2 | 5 |
| What a class is like | 11 | 3 | 5 |
| For whom, from when | 10 | 2 | 4 |
| Timetable | 9 | 3 | 1 |
| What to bring | 6 | 0 | 4 |
| Prices | 5 | 1 | 2 |
| Safety, the doctor's word | 5 | 0 | 1 |
| Pelvic floor, diastasis | 4 | 0 | 1 |
| Testimonials | 4 | 1 | 1 |

Our postnatal page gives three of its six sections to what 4 to 5 pages of 56 head a section with (the pelvic
floor, the diastasis, what yoga does and does not do, the doctor's word), and gives one row of its practical table,
still «à confirmer», to what 12 of 13 postnatal pages head a section with: coming with the baby. [inferred from the table and the page]

## Postnatal round (2026-12-04)

Asked by Mateo before rebuilding the postnatal page, with one new fact from him: Sofia does not teach postnatal
yet; it starts in 2027, not in January (his word, 2026-12-04, not hers).

The 52 peer pages that cover postnatal (13 postnatal only, 39 with both subjects), 45 of them readable, were
searched for three things and every match read in its sentence (`post.py`, `peers-postnatal.jsonl`).
[tested · `python3 -I post.py peers.json post.jsonl` · 2026-12-04 · author]

- **From how many weeks after the birth:** 11 pages give a number. Six weeks is the usual one (10 of 11 name it,
  alone or inside a range such as «6 to 8» or «4 to 6»); the range is 4 to 8; three give a later one after a caesarean (6 to 8 weeks, or two
  months). Sofia's own rule is later than all of them: after the pelvic-floor rehabilitation with a physio.
- **The baby:** 31 of 45 pages speak of coming with the baby; 4 say until when (6 to 9 months, or until the baby
  crawls). With the headings count above (12 of 13 postnatal pages head a section with it), this is the first
  thing a postnatal page says, and on ours it is one row, «à confirmer».
- **A class that has not started yet:** 3 pages have one. All three say so in a sentence and give a way to be told
  when it opens: a waiting list («tu reçois en avant-première la date d'ouverture»), a newsletter («so you'll know
  when we start»), or «premières dates à venir prochainement». None hides the class or shows it as running.

What it means for the page: say plainly that the classes start in 2027, make the page's one action «tell me when
it starts», keep the same six moments as prenatal, and give the baby its own place once Sofia says whether babies
come.

### How the peers word «when can I start again» (2026-12-04)

Asked by Mateo for the information only, not the layout. Eleven of the pages above that give a number of weeks
were opened and the sentence around it read. [read · curl of each page, the sentence around the number · 2026-12-04 · author]

- 10 of 11 say it in one or two sentences; none tells it as steps with a paragraph under each.
- 5 put it as a question the reader would ask («When can I start postnatal yoga?», «Quand reprendre le yoga après
  l'accouchement ?»), as a heading or in the questions.
- 5 tie it to a health professional's word (the postnatal check, «clearance», «l'avis de votre professionnel de
  santé»); 3 give a later number after a caesarean.
- The shortest complete one: «From 6 weeks after a vaginal birth, or 8 weeks after a caesarean, once you've had
  your postnatal check with your GP or midwife.»

Applied: the stop keeps Sofia's three steps, which no peer has, but each is a short name and one line; the lines
that explained the hospital's calendar are cut.

### What the peers say the practice does (2026-12-04)

Asked by Mateo to make each page's information section fuller: «donde se expliquen cosas, del bien que le hace al
cuerpo». The 68 peer pages were read again, 63 of them readable, and each searched for thirteen themes in French,
English and Spanish (`benefits.py`, `peers-benefits.jsonl`). A theme counts once per page, wherever it is named.
[tested · `python3 -I benefits.py peers.json benefits.jsonl` · 2026-12-04 · author]

| Theme | Prenatal pages (16) | Postnatal pages (13) | Pages with both (34) |
|---|---|---|---|
| Stress, calm, rest | 12 | 13 | 27 |
| Back, posture | 11 | 10 | 20 |
| Strength, tone | 11 | 10 | 24 |
| Breath | 11 | 7 | 23 |
| Mobility, suppleness | 10 | 5 | 9 |
| Sleep, tiredness, energy | 7 | 9 | 17 |
| Pelvic floor | 6 | 7 | 21 |
| Other mothers, community | 5 | 8 | 20 |
| Core, belly, diastasis | 4 | 7 | 13 |
| Preparing for the birth | 5 | 2 | 14 |
| Time for yourself | 1 | 6 | 7 |
| Bond with the baby | 2 | 5 | 9 |

- The same four lead both pages: calm, the back, strength and the breath. Prenatal adds mobility; postnatal adds
  tiredness and energy, other mothers, the belly and time for oneself.
- The wording is a list of short lines under «Les bienfaits» or «Pourquoi pratiquer», several of them medical
  («reduces the risk of preterm labor», «améliore le sommeil»). None of the lines read gives a source.
- A word match is a theme named, not a claim checked: «dos» also matches a class for the back in a menu.

What it means for the pages: a section of what the practice brings is the convention, and four to six short lines
fill it. On Sofia's site a line that would need a source is cut (her rule, 2026-12-01), so ours stay with what a
mother feels and does (breathing, the back, strength, calm, a moment for herself) and with what Sofia has said
herself (her exercises help the pelvic floor's mobility, stability and strength; they help reduce a diastasis).
Applied so far: the postnatal card «Ton corps, étape par étape», whose lines are ours and provisional.

## Still missing

- Smoothness at 240 Hz and on a real phone: headless Chrome is 60 Hz with the GPU off.
- The 4 sites that never opened (L.I.S.A., Live From The Moon, Dwell, Ponpon Mania) and what sits behind the
  «enter» button of 21 others.
- Library flags in `scan.mjs` are unreliable for bundled sites (ours reports no GSAP), and its `lottie` and
  `booking` counts over-match; none of them is used above.
- A reference for the passage between two pages: none of the 127 sites morphs one drawing into another across a
  navigation. Next's guide (`node_modules/next/dist/docs/01-app/02-guides/view-transitions.md`) says shared
  elements work in the App Router with no configuration; it was read, not built. [read]
- Art. Lebedev's maternity home (a drawing as navigation) was read from its case page only.

## Applied, parked, needing a word

- **Applied:** nothing on the pages.
- **Parked:** the build, until the direction is chosen.
- **Needing a person's word:** the direction (A, B or C), from Mateo; the short texts and whether new hand-made
  drawings are made, from Sofia.

## Fourth round (2026-12-04): how the reference leaves its opening

- stayveluwe.com puts one band of foliage between its opening and its first section: `div.section-divider.foliage-transition`, 1425 × 950 px at a 1440 × 900 window, moving with the page (its top went 518 → 418 → 218 → 18 → −182 px over scroll 0 → 100 → 300 → 500 → 700 px), the opening scrolling away under it. After it the page is plain cream with a title and three pictures; a second band of autumn leaves closes that section. [tested · `node dom.mjs https://stayveluwe.com/ narrow/vel2 14 130 enter` · 2026-12-04 · author]
- Applied: `src/components/scene/LeafCurtain.tsx`. Ours differs in two ways: the opening waits in place (sticky) instead of scrolling away, and the rows behind rise a little later than the front one.

## Fifth round (2026-12-04): the «Is it for me?» block

- 17 of the 56 peer pages with headings have one that asks who it is for or when to start (30 headings). [tested · regex over `peers-headings.jsonl` · 2026-12-04 · author]
- Six opened at that heading (inclusive-yoga.fr, yay-yoga.com, small-yoga-pilates.fr, lushtums.co.uk/brighton-hove, prenatalyogacenter.com, villafamille.fr): three are a bullet list beside a photo, one an accordion of questions, two plain paragraphs. No drawing in any; the block holds no link in four of six, and no ask for a message in any. [tested · `node sect.mjs <url> <out> <heading regex>` (kept outside the repo) · 2026-12-04 · author]
- stayveluwe.com's second section: a left-aligned title, one line, three drawn cards with wavy edges, each with a name and two facts. [tested · screenshots `vel2-04`, `vel2-06` · 2026-12-04 · author]
- Options put to the owner: three drawn cards (Veluwe's form), one scene with the cautions as small print, or words only. Not decided here.
- Second look, centred blocks with pictures on both sides (owner's ask): 12 sites scanned, 3 have one. headspace.com: heading and button centred, small round portraits scattered left and right, figures under. peanut-app.io: three centred columns, a picture under each, a line of proof and one button below. hibobbie.com: big centred heading, a paragraph, two buttons side by side (the main one and one for the newcomer). finchcare.com, flo.health, helloclue.com, duolingo.com, notion.com, lovevery.com, stayveluwe.com, howwefeel.org: none found by the scan; mailchimp.com's hit was a pop-up. [tested · `node centre.mjs <url> <outDir>` (kept outside the repo) · 2026-12-04 · author]

## Sixth round (2026-12-04): the time after the birth, and the form of the information sections

Asked by the owner: the postnatal card should go by time (weeks or months) with true information, and the
information sections of both pages need references.

### What the health bodies say, by period

Collected by a helper (Sonnet) from the pages themselves. Rows marked `summary` came through a page summariser
and were not checked word by word; rows marked `PDF` were read in the PDF's text. None was re-opened by the author.

| Period | What is said | Who | Tag |
|---|---|---|---|
| First weeks | Bleeding usually stops after 6 to 8 weeks | NHS, nhs.uk/pregnancy/labour-and-birth/early-days | summary |
| First weeks | The pelvic floor can be felt again from the day after the birth | Promotion Santé Suisse brochure on hepa.admin.ch | PDF |
| First weeks | Light activity as soon as possible; moderate from 4 weeks | CHUV, «Bouger pendant et après la grossesse» | summary |
| First weeks | Walking can start at once, at low to moderate intensity | sante.fr, «L’activité physique après l’accouchement» | summary |
| 6 to 12 weeks | Postnatal check at 6 to 8 weeks | NHS, «Your post-pregnancy body» | summary |
| 6 to 12 weeks | The gap between the abdominal muscles is usually back by 8 weeks | NHS, same page | summary |
| 6 to 12 weeks | Pelvic floor rehabilitation is done two or three months after the birth | HUG, «Rééducation du périnée après accouchement» | summary |
| 6 to 12 weeks | Impact (running, jumping) from 6 weeks, gradually | CHUV | summary |
| 6 to 12 weeks | More intense activity 6 to 8 weeks after a vaginal birth | sante.fr | summary |
| 3 to 6 months | Running is not advised before 3 months | Goom, Donnelly, Brockwell 2019 (professional guideline) | PDF |
| 3 to 6 months | The pelvic floor muscle's recovery is at its most by 4 to 6 months | same | PDF |
| 6 to 12 months | A caesarean's abdominal fascia has 73 to 93 % of its strength at 6 to 7 months | same | PDF |

- The numbers disagree: moderate activity is 4 weeks (CHUV), 6 to 8 weeks (sante.fr) or «within 12 weeks»
  (INSPQ); CHUV says the timing does not depend on the kind of birth, sante.fr and Goom say a caesarean takes
  longer. [snippet · helper's report · 2026-12-04 · vendor pages]
- Nothing solid says what postnatal yoga does after a number of weeks of practice. The one review opened
  (Munns et al., Heliyon 2024, 6 studies, 377 women, programmes of 4 to 12 weeks) is on mood only and gives no
  result by week; its authors call the evidence limited. [snippet · helper's report · 2026-12-04 · author]
- Not opened: ACOG (payment wall), HAS and WHO (403), RCOG. Nothing found on tiredness by period.
- Applied: the card goes by time after the birth, in Sofia's own three steps, without week numbers and without
  a claim about what yoga does after N weeks (`IntensityScene`). Its lines say only what the rows above agree
  on: rest and walking first, the check and the rehabilitation before her class, strength later.

### The form of the information sections

Ten sites re-opened at 1440 × 900 and scrolled (`ref.mjs`, screenshots, 2026-12-04, author) [tested]:

- stayveluwe.com (entered past its sound gate): its information is never a grid of text boxes. Three drawn cards
  with a name and two facts; a painting with dots that open speech bubbles; a drawing at the left with a title,
  two lines and a button at its right. The drawing carries each section.
- hibobbie.com: one subject in the middle (a baby) with what the product gives written at its sides.
- headspace.com: a row of tabs over one large coloured panel.
- peanut-app.io, flo.health, helloclue.com: rows of icons with a line each, photos, no drawing.
- The four yoga pages (yay-yoga.com, lushtums.co.uk/new-mum, inclusive-yoga.fr, theyogarden.ch): bullet lists
  of «bienfaits» beside a photo, or pastel boxes of text (LushTums). None draws.
- Applied: «Ce que la pratique t’apporte» is five lines along one drawn plant (`WhatItBrings`), Bobbie's form
  with a plant as the subject, since the woman is already the subject of the card above. No page found does
  exactly this: the plant is ours.
- Second ask (owner, same day): a reference for the closing part («Périnée et diastase», «Avant de venir»),
  «something at the left and something at the right». From the same screenshots: stayveluwe.com's shop block is
  a drawing at the left with a title, two lines and a button at the right; headspace.com's panel is text at the
  left and a picture at the right; hibobbie.com's «It's not a secret» has its title at the left and its claims at
  the right. None of the ten is a «can / cannot» section: only the left-and-right form is taken. Applied:
  `CanCannot` and `BeforeYouCome` are laid left and right on a computer. [tested · the screenshots above]
- Third ask (owner, same day): he liked neither form of the closing part and asked for the top reference's.
  stayveluwe.com again, at full size (`vel-2`, `vel-6`): its blocks are a picture with a wavy hand-cut edge, a
  title and one or two lines beside or under it, and no box of text anywhere. Applied: `WavyPicture` beside
  plain text in `CanCannot` and `BeforeYouCome`. [tested · screenshots · 2026-12-04 · author]
- Outcome (owner, same day): the closing part was taken out of both pages in all three forms, to be settled
  with Sofia; `CanCannot`, `BeforeYouCome` and `WavyPicture` no longer exist.

