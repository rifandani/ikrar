---
version: 1
slug: "src-features-undangan"
primary_target: "src/features/undangan"
related_targets: []
---

# Undangan guest view — Template "Buku Tamu"

## Scope and mode
- Surface: the Undangan that a Tamu opens from a Link Personal or the Link Umum. Mode: Experience; the RSVP rows follow Operate rules.
- Delivers: the shared section/state skeleton for every Template, the first free Template "Buku Tamu", and a quiet Ikrar frame (colophon + growth link on the free tier, closed page).
- Audience: guests on phones in WhatsApp/Instagram in-app browsers, many older, on slow data. Job: see their own Acara, reply, leave an Ucapan, see Amplop details.

## Decisions confirmed by the user
- RSVP is per Acara (Hadir / Tidak hadir + headcount up to the seat quota), locked after the deadline.
- Bookcloth: the couple chooses from tested cloths (garnet default, jade, indigo, plum). Page and ink never change.
- Ink face: a neat print hand, only for names and guest-written entries, never for dates or venues.
- Photos: pasted-in prints with photo corners on the Mempelai page; no empty frame without photos.
- Faith- and adat-neutral; the opening quote is an optional couple field. Must look complete with no photos.
- No cover gate: the book opens on the guest's own page. Music never autoplays.

## Direction contract
THESIS: The Undangan is the couple's guestbook, opened at the one ruled line that already carries your name; you answer on that line. It refuses the category's "Kepada Yth. / Buka Undangan" cover gate, floral corners and gold script.
OWN-WORLD: Garnet bookcloth (or jade, indigo, plum) frames a cool white folio page with blue ruling and a red double margin. Couple's names and headings in high-contrast set type; facts in a plain workhorse sans; guest entries in blue-ballpoint neat print. A silk ribbon is the section bookmark. State is ink: blank line, inked line, one strike-through. No cards, no gradients, no gold.
STORY: The guest sees their name already written, sees only their Acara with date, time zone and venue, ticks Hadir or Tidak hadir per Acara with a headcount, then reads and writes Ucapan, and finds the Amplop pocket in the back cover.
FIRST VIEWPORT: On a 390px phone the cloth shows as a thin edge; the page fills the screen. Top: the couple's names as the heading, across two ruling lines over the red margin, then the date; no label above them. Then the guest's numbered row: name inked in blue, each invited Acara on its own line with tick boxes, and the primary "Simpan jawaban" action inside the first screen. Ribbon tab at the top right opens the section list.
FORM: Buku Tamu (the reception guestbook), grounded list position 3 of 7, seed:2ffc41e18ab17c5f. Raises kept: one carrier for state; AA ink contrast; Ucapan land live with an honest count; ruling = baseline grid; three type sizes per page; the only arrival motion is the name inking itself once.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Open items
- The API is not in this repository; the guest view reads it through `@workspace/core/undangan`. A sample route renders labelled sample data for the Template gallery and for review.
