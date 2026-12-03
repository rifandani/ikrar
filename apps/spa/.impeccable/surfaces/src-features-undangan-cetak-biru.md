---
version: 1
slug: "src-features-undangan-cetak-biru"
primary_target: "src/features/undangan/cetak-biru"
related_targets: []
---

# Undangan guest view — Template "Cetak Biru"

## Scope and mode
- Surface: the Undangan that a Tamu opens from a Link Personal or the Link Umum, rendered with the Cetak Biru Template. Mode: Experience; the RSVP rows follow Operate rules.
- Shares the section/state skeleton and business rules of every Template (ADR-0016). Same audience and job as Buku Tamu.

## Decisions confirmed by the user
- Vibe: an architect's blueprint for the home that the couple builds together. Drafting grid, dimension lines with arrowheads, construction lines, a drawing title block (project: the wedding; drawn by: the couple; sheet numbers 01/05).
- Each Acara is a site plan with a north arrow, grid coordinates and a small schematic of the venue. A saved answer gets a red "Disetujui / Approved" stamp in the revision box. Ucapan are revision notes. Amplop is a specification sheet.
- Original inline SVG and CSS only. No raster images, no third-party artwork. Lines draw themselves on scroll; prefers-reduced-motion shows them drawn.
- Palets: Prusia (cyanotype, white lines on prussian blue), Kalkir (graphite on tracing paper), Diazo (violet-blue lines on a pale diazo print).
- Fonts: B612 (names, headings, text; latin only, weights 400 and 700) + JetBrains Mono (dimensions, labels, coordinates, numbers).
- Premium Template (label only).

## Direction contract
THESIS: The Undangan is a set of construction drawings for the couple's future home: each section is one numbered sheet, and each answer the guest saves is approved with a stamp. It refuses the category's cover gate, floral corners and gold script, and refuses a "tech" look: the mono face carries only measurements, labels and numbers.
OWN-WORLD: A drafting grid under the whole page. Each section is a sheet with a 2px border and thin construction lines that run past its corners, and a title block at the foot (Proyek, Digambar oleh, Tanggal, Lembar NN/NN). Space Grotesk for names and every fact, JetBrains Mono for dimension labels, times, sheet numbers and account numbers. Choices are dashed boxes that become solid with a drawn X. The only warm colour is the red stamp. No gradients, no photos needed, no shadows on controls.
STORY: The guest sees the two nicknames drawn large with a dimension line that measures the date, their own name and seat count, chooses Hadir or Tidak hadir per Acara and saves; a red stamp lands in the revision box of each saved Acara. Then the couple as an elevation pair, the Acara as site plans with map links, Ucapan as numbered revision notes, and Amplop as a specification sheet.
FIRST VIEWPORT: On a 390px phone the sample notice, then sheet 01: the nicknames in large B612 with a cyan ampersand, the date dimension line, the guest name and seats, and the first Acara with its revision box and two choice boxes. A "Halaman" button with a 2px border is fixed at the top right.
FORM: Cetak Biru (architectural blueprint), seed: none (pinned) — "An architect's blueprint for the home the couple builds together", confirmed by the user.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
