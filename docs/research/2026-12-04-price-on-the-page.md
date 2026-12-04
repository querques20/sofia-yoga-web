# Is the price shown on the page, or asked by message?

Date: 2026-12-04. Question (owner): on a prenatal yoga page, is the price usually on the page or does the visitor
ask for it on WhatsApp? Decision it feeds: whether the practical block of the prenatal page keeps a price box.

## Recommendation

Keep the price box and show Sofia's price in it as soon as she gives it; until then it shows «à confirmer» and the
WhatsApp button covers the question. Firmness: medium-high on what peers do (measured on 55 sites), low on whether
it converts better (no data for a solo teacher).

## What was measured

The 68 peer pages of `2026-12-03-prenatal-postnatal-experience.md` (61 sites), read as the HTML the server sends:
a currency amount in the class page's text, then in up to two same-site pages linked under a price word (tarifs,
prix, pricing, precios, rates, fees, membership). Every match was read in its sentence. Scripts and the row per
page: `2026-12-04-price-on-the-page/`.

| Sites read: 55 of 61 | Price on the class page | One click away | None found |
| --- | --- | --- | --- |
| All | 23 | 15 | 17 |
| Solo teachers (10) | 4 | 2 | 4 |
| Studios (31) | 11 | 13 | 7 |
| Midwives, doulas, birth centres (8) | 4 | 0 | 4 |
| Brands, programmes (6) | 4 | 0 | 2 |
| In Switzerland (13) | 5 | 3 | 5 |
| With a WhatsApp link (19) | 8 | 5 | 6 |

[tested · `python3 -I price.py peers.json price.jsonl` then `price2.py` · 2026-12-04 · author]

- **38 of 55 sites (69 %) give a price** on the class page or one click from it.
- **A WhatsApp link does not replace the price:** 13 of the 19 sites that have one still show it.
- **No page says «price on request».** The 17 with none simply do not mention it; 3 of them send the visitor to a
  booking tool (Wix Bookings, Eversports) where the price probably is, and 5 are thin pages (under 350 words read),
  so some of these 17 may show a price a script cannot see. [tested · same run · 2026-12-04 · author]
- **Not read:** 6 sites sent no usable HTML.

## Prices in French-speaking Switzerland

| Who | What the page says |
| --- | --- |
| Independent teacher, Geneva | Group class CHF 30, prenatal or postnatal class CHF 35 (earlier report, 2026-11-16) |
| Physiotherapy practice, Geneva | Group class of 60 minutes CHF 35, 10 for CHF 300 |
| University hospital, Geneva | Two 90-minute sessions CHF 130 |
| Studio, Geneva area | First class CHF 30 and the second free |
| Perinatal teacher, Lausanne | Single class CHF 42, 5 for CHF 190, 10 for CHF 340 |
| Studio (trial, single, 5, 10) | CHF 25, 42, 200, 300 |
| Studio | 10 classes CHF 240 |

[read · each site's class or price page · 2026-12-04 · vendor]

So a single class runs CHF 30 to 42, a pack of 5 or 10 is the usual second line, and a cheaper first class
appears on two of the seven.

## Second round: what the others do instead, and what people say they want

- The pages with no price were re-read around every price, booking and sign-up word: none asks the visitor to write
  for the price. [tested · `price2.py` · 2026-12-04 · author]
- The only evidence on what visitors want is the survey already cited in `2026-11-20-home-cta-user-journey.md`:
  prices are among what people look for first on a local business's site, and missing prices put them off
  [snippet · BrightLocal, 811 respondents, 2014, US and Canada · vendor]. It is old and not about yoga.

## Still missing

- Whether showing the price brings more first messages for a solo teacher: no study found, and this site has no
  visitor data.
- Prices loaded by a script or shown only inside a booking tool: not seen by this read.
- The pages were not looked at in a browser in this round.

## Applied, parked, needing a person

- **Applied:** nothing changed; the prenatal page's practical block already has a price box showing «à confirmer».
- **Parked:** a separate schedule-and-prices page (it cannot exist before Sofia confirms them).
- **Needing Sofia's word:** her price per class, whether she sells a pack, and whether the first class is cheaper.
