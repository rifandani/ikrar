---
version: 1
slug: "src-features-undangan-karcis"
primary_target: "src/features/undangan/karcis"
related_targets: []
---

# Undangan guest view — Template "Karcis"

## Scope and mode
- Surface: the Undangan that a Tamu opens from a Link Personal or the Link Umum, rendered with the Karcis Template. Mode: Experience; the RSVP stubs follow Operate rules.
- Shares the section/state skeleton and business rules of every Template (ADR-0016). Audience and job are the same as Buku Tamu: older guests on phones in in-app browsers, slow data.

## Decisions confirmed by the user
- Vibe: a train or boarding ticket. Perforated stubs, monospaced fields, one stub per Acara, a punched hole when the answer is saved.
- Fonts: Barlow Condensed 700 (headings, names) + Overpass Mono (ticket fields, body). Self-hosted, loaded only with this Template.
- Palets: Kereta (rail blue), Senja (burnt orange), Arang (charcoal), as the ground colour; pale ticket paper on top.
- Free tier Template.

## Direction contract
THESIS: The Undangan is the guest's own ticket to the wedding: their name is printed as the passenger, each Acara is a stub, and answering punches it. It refuses the category's cover gate, floral frames and gold script, and also refuses a generic "card" layout.
OWN-WORLD: Drenched station-board ground (rail blue, burnt orange or charcoal) under pale security-printed ticket paper with a guilloche wave tint. Condensed uppercase set type for names and headings, Overpass Mono for every field. Perforations with notches divide stubs; a punched round hole is the only saved-state carrier. The schedule is a dark departure board with amber time numerals. Ucapan print as thermal receipt slips. No gradients, no shadows on controls, no rounded cards.
STORY: The guest sees the route "Rina —— Dimas" and the date, finds their name printed as the passenger with their seat count, chooses Hadir or Tidak hadir on each stub, validates, and sees each stub punched. Then they read the manifest of the couple, the departure board of Acara with maps, the receipts of Ucapan, and the Amplop counter.
FIRST VIEWPORT: On a 390px phone, a thin sticky bar on the ground (route initials left, "Halaman" menu right). Under it the ticket fills the width: the two nicknames in huge condensed caps joined by a drawn rail line, the long date under them, a perforation, then the passenger block (name in bold mono, seats, guest number) and the first Acara stub with its two choice buttons; the validate button is reachable within the first screen on Link Personal.
FORM: Karcis (train / boarding ticket), seed: none (pinned) — "Karcis (train/boarding ticket): perforated stub, monospaced fields, a ticket per Acara, punched hole = RSVP done."
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
