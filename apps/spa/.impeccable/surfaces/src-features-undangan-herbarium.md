---
version: 1
slug: "src-features-undangan-herbarium"
primary_target: "src/features/undangan/herbarium"
related_targets: []
---

# Undangan guest view — Template "Herbarium"

## Scope and mode
- Surface: the Undangan that a Tamu opens from a Link Personal or the Link Umum, rendered with the Herbarium Template. Mode: Experience; the RSVP rows follow Operate rules.
- Shares the section/state skeleton and business rules of every Template (ADR-0016). Same audience and job as Buku Tamu.

## Decisions confirmed by the user
- Vibe: a pressed-flower specimen book. Cotton-rag paper sheets, paper tape strips, botanical specimen labels. The couple are the "collectors" and the Acara venue is the "locality".
- Drawings: original inline SVG line drawings of melati (jasmine), kenanga and pakis (fern), and pressed leaves. No raster images, no third-party artwork, no religious symbols.
- Palets: Pakis (fern-green ink on cream), Mawar (dusty rose), Melati (jasmine ivory with sepia ink).
- Fonts: Cormorant Garamond (names and headings only) + Crimson Pro (all body text, labels, facts). Cormorant never sets body text.
- Premium Template (label only).

## Direction contract
THESIS: The Undangan is a herbarium that the couple put together for this wedding: each Acara is a specimen sheet with its label, and each answer the guest saves presses one jasmine flower onto the sheet. It refuses the category's cover gate, floral corner ornaments and gold script, and refuses using flowers as a border frame on a white page.
OWN-WORLD: A pale board ground with fine paper fibres; light cotton-rag sheets lifted by a soft shadow and held by translucent paper tape. Hairline ink drawings with pale leaf and petal washes. Specimen labels are ruled boxes with a double line and small-caps keys (Kolektor, Tanggal, Lokasi). Ucapan are white note slips taped beside a pressed leaf. Amplop is a seed packet with a flap and a dashed perforation. Ink is a dark tint of the Palet colour (AA on every surface, 5.6:1 or more). No gradients, no gold, no photos needed.
STORY: The guest sees the couple's names large on the title sheet beside a taped fern, the date, their own name and seat count, chooses Hadir or Tidak hadir per Acara and saves; a jasmine flower presses into the empty dashed spot beside each saved Acara. Then the couple and parents, the Acara specimen sheets with maps, Ucapan, and the Amplop seed packet.
FIRST VIEWPORT: On a 390px phone the board shows at the edges; the title sheet holds the two nicknames in large Cormorant Garamond with a small italic ampersand, a fern frond taped at the right edge, the long date in small caps, then the guest sheet with name, seats, the first Acara and its two choice boxes. A "Halaman" paper tag is fixed at the top right.
FORM: Herbarium (pressed-flower specimen book), seed: none (pinned) — direction given by the user in the 2026-12-03 session.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
