---
version: 1
slug: "src-features-landing"
primary_target: "src/features/landing"
related_targets: ["src/app/routes/index.tsx"]
---

# Landing page — "The Cloth Sample Book"

## Scope and mode
- Surface: the public home page at `/` (ikrar.id). Mode: Persuade.
- Audience: Indonesian couples who plan a wedding, often after they saw an Undangan as a guest (the colophon links here). Mostly on phones.
- Job: understand the offer in seconds, believe "each guest is personal and private", and open the live sample Undangan.
- Primary action: "Buka contoh undangan" to `/contoh/buku-tamu` (with the chosen cloth). Secondary: "Masuk" to `/login`.
- Constraints: no invented proof (no couples, testimonials, numbers or prices). Sample data is labelled. Later features (Hari H, Kenangan) are marked "segera".
- World: extends the Buku Tamu world from DESIGN.md (user confirmed); reuses its tokens and components.

## Direction contract
THESIS: The landing page is a bookbinder's cloth sample book for the Undangan: the visitor re-covers the book with a swatch and answers a live guest row on the sample page. It refuses the category's hero-plus-feature-cards page and the gold-script mockup phone.
OWN-WORLD: Woven bookcloth (garnet default, jade, indigo, plum) is the page ground; cloth swatches with weave are the selector. A cover label with a double rule carries the offer; cool white folio sheets with blue ruling and a red double margin carry everything else. Bodoni names and headings, system sans facts, blue Patrick Hand for people's writing, Ballpoint Blue stamp. No cards, no gradients, no gold.
STORY: The visitor reads the offer on the cover label, taps a cloth and sees the whole book re-cover, ticks Hadir on a sample guest row and saves it, sees the couple's guest list where each row has its own private link and its RSVP in ink, reads the contents (Janji now, Hari H and Kenangan later) and the honest money/privacy pocket, then opens the full sample.
FIRST VIEWPORT: Desktop: cloth ground; a thin top line with the Ikrar wordmark and "Masuk". Left column: the cover label with the display headline, one offer paragraph, the stamp "Buka contoh undangan" and a pen link, then four swatches in a rack, all inside 1440x900 (label first so the stamp stays high). Right column: the sample folio sheet, live: couple names, date, the guest's name inking itself, two Acara with tick boxes, "Simpan jawaban". Phone: wordmark, cover label with the stamp inside the first screen, then swatches, then the sheet.
FORM: Cloth Sample Book, grounded list position 4 of 7, seed:a8655f62b9136caf. Signature interaction: choosing a swatch re-covers the whole page (cloth colour transitions, the ribbon and photo-corner tones follow). Motion grammar: one cloth change transition and the name inking once, word by word from pale ink, when the sheet is in view (a wrapped name always reads whole); nothing else enters.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Open items
- Sign-up and the couple dashboard do not exist yet; the stamp leads to the sample.
- Package prices are not decided; the page names the tiers without prices.
