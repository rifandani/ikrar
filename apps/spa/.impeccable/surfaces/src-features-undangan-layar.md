---
version: 1
slug: "src-features-undangan-layar"
primary_target: "src/features/undangan/layar"
related_targets: []
---

# Undangan guest view — Template "Layar"

## Scope and mode
- Surface: the Undangan that a Tamu opens from a Link Personal or the Link Umum, rendered with the Layar Template. Mode: Experience; the RSVP ticket follows Operate rules.
- Shares the section/state skeleton and business rules of every Template (ADR-0016). Same audience and job as Buku Tamu.

## Decisions confirmed by the user
- Vibe: a cinema night. The page is a dark theatre. The couple are the opening title card on a lit marquee; each Acara is a showtime (jadwal tayang); the RSVP is a seat ticket at the box office (loket); Ucapan are the end credits; Amplop is the box-office window.
- Motifs: marquee lightbulbs, film grain, one projector beam, sprocket holes. All are original CSS and inline SVG. No raster images, no third-party artwork.
- Palets: Beludru (velvet red), Seluloid (sepia), Malam (blue-black). The ground is a velvet curtain in the Palet colour.
- Fonts: Big Shoulders Display (700, 900; marquee, headings, names) + Courier Prime (400, 400 italic, 700; text, credits, every fact).
- Free Template (label only).

## Direction contract
THESIS: The Undangan is one screening of the couple's film: their names light the marquee, the guest holds a ticket with their name on it, and each saved answer stamps the stub "Sah". It refuses the category's cover gate, floral corners and gold script, and refuses cinema clichés such as popcorn, clapperboards and star ratings.
OWN-WORLD: A velvet curtain field in the Palet colour, a faint projector beam from the top, and film grain over everything. The marquee is a black box ringed with chasing bulbs. The ticket is a roll ticket in a light paper colour with notched edges and dark ink; each Acara is a stub under a dashed perforation. Below it a black filmstrip with sprocket holes carries the other sections as frames. Big Shoulders Display in uppercase for every display line; Courier Prime for every fact. Body text is 19px or larger, light ink on near-black or dark ink on the ticket paper.
STORY: The guest sees the couple's names in lights, the date, then the ticket with their own name and seat count; they choose Hadir or Tidak hadir per Acara and save; a "Sah" stamp lands on each saved stub and the stub tears a little. Then the couple as title credits, the Acara as showtimes with maps, Ucapan as end credits, the Amplop window, and "Tamat".
FIRST VIEWPORT: On a 390px phone the curtain shows at the edges; the bulb-ringed marquee holds the two nicknames in large Big Shoulders Display, the date in bulb colour under it, then the top of the ticket with "Tiket masuk" and the guest's name. A "Halaman" button with a bulb-colour edge is fixed at the top right.
FORM: Layar (cinema night), seed: none (pinned) — the marquee, ticket, showtime and credits vocabulary given by the user in the 2026-12-03 session.
MOTION: Bulbs chase, the beam flickers, the grain moves, the stamp lands and new Ucapan roll up. All of it stops under prefers-reduced-motion.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md.
