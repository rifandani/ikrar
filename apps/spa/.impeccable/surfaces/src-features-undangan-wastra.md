---
version: 1
slug: "src-features-undangan-wastra"
primary_target: "src/features/undangan/wastra"
related_targets: []
---

# Undangan guest view — Template "Wastra"

## Scope and mode
- Surface: the Undangan that a Tamu opens from a Link Personal or the Link Umum, rendered with the Wastra Template. Mode: Experience; the RSVP rows follow Operate rules.
- Shares the section/state skeleton and business rules of every Template (ADR-0016). Same audience and job as Buku Tamu.

## Decisions confirmed by the user
- Vibe: Indonesian hand-drawn batik (batik tulis). Motif: an original drawing inspired by Truntum (the motif the bride's parents traditionally wear; love that grows again). Not a copy of a real batik sheet. No religious symbols.
- Palets: Indigo, Soga (soga brown), Kunyit (turmeric). The whole page is the dyed cloth.
- Fonts: Alegreya (calligraphic humanist serif, names and headings) + Alegreya Sans (text).
- Premium Template (label only).

## Direction contract
THESIS: The Undangan is a length of batik cloth dyed for this wedding: Truntum flowers bloom across the field, and each answer the guest saves blooms one more flower. It refuses the category's cover gate, floral corner ornaments and gold script, and refuses using batik as a thin border on a white page.
OWN-WORLD: Drenched dye field (indigo, soga brown or turmeric) with a Truntum pattern drawn in canting line: eight-petal flowers and cecek dots. Plain un-patterned panels sit on the field like the blank badan of a kain, edged with a cecek dot line; a row of tumpal triangles divides sections. Ink is the undyed cloth colour (cream on indigo and soga, dark brown on turmeric). Alegreya italic for names, Alegreya Sans for every fact. Choice boxes fill with ink like a second dye bath. No gradients, no gold, no photos needed.
STORY: The guest sees the couple's names drawn large on the cloth, the date, their own name and seat count, chooses Hadir or Tidak hadir per Acara and saves; a Truntum flower blooms beside each saved Acara. Then the couple and parents, the Acara with maps, Ucapan, and Amplop.
FIRST VIEWPORT: On a 390px phone the patterned field shows at the edges; a top panel holds the two nicknames in large Alegreya italic with a small ampersand, the long date, a tumpal row, then the guest panel with name, seats, the first Acara and its two choice boxes. A "Halaman" button with a dotted edge is fixed at the top right.
FORM: Wastra (batik tulis, Truntum), seed: none (pinned) — "Wastra (Indonesian textile, batik tulis): an indigo-and-soga colour field, canting-line ornaments drawn in SVG, adat-aware but not religion-specific", with the Truntum motif confirmed by the user.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
