---
version: 1
slug: "src-features-undangan-majalah"
primary_target: "src/features/undangan/majalah"
related_targets: []
---

# Undangan guest view — Template "Majalah"

## Scope and mode
- Surface: the Undangan that a Tamu opens from a Link Personal or the Link Umum, rendered with the Majalah Template. Mode: Experience; the RSVP coupon follows Operate rules.
- Shares the section/state skeleton and business rules of every Template (ADR-0016). Same audience and job as Buku Tamu.

## Decisions confirmed by the user
- Vibe: a glossy Indonesian pop magazine. The couple is the cover story, the love-story quote is a pull quote, Ucapan are letters to the editor.
- Saturated cover colour on the first screen; white inside pages with that colour as the spot colour. Not ivory, not hairline editorial.
- Palets: Fuchsia (hot pink cover, black type), Kobalt (cobalt cover, white type), Limau (chartreuse cover, black type).
- Fonts: Archivo (variable width: expanded masthead, condensed cover lines) + Gelasio (articles and letters).
- Premium Template (label only).

## Direction contract
THESIS: The Undangan is a special wedding issue of a pop magazine, and the guest is on the cover: their name is a cover line and the RSVP is the tear-out reader coupon. It refuses the category's cover gate, florals and gold script, and the AI-editorial default of ivory paper, hairlines and italic display serif.
OWN-WORLD: Drenched cover colour (fuchsia, cobalt or chartreuse) with a black or white expanded-grotesque masthead of the couple's names, thick 3px rules, condensed cover lines, and a barcode box. Inside, pure white pages with the Palet as spot colour: huge spot numerals for the agenda, a spot-colour block behind headlines, a pull quote with oversized marks, letters set in a readable serif and signed. The coupon has a dashed cut line and scissors; a saved answer gets a marker highlight. No gradients, no glass, no rounded cards.
STORY: The guest sees the couple as the masthead and the issue date, reads a cover line with their own name and seat count, fills in the coupon per Acara and sends it, then turns to the table of contents, the profile, the agenda with maps, the letters, and the classified-ad Amplop.
FIRST VIEWPORT: On a 390px phone the cover colour fills the screen: masthead names at 22–24vw across two lines, a thick-ruled dateline, then the guest cover line in condensed caps, then the top of the coupon with the first Acara row. A small black "Isi" tab sits at the top right.
FORM: Majalah (glossy pop magazine), seed: none (pinned) — "Majalah (editorial magazine): a big cover with the couple as the cover story, a column grid, pull quotes for the love story, Ucapan as letters to the editor", refined by the user to a glossy pop-magazine cover with Fuchsia/Kobalt/Limau.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
