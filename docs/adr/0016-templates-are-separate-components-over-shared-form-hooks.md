# Templates are separate components over shared form hooks

> Recorded on 2026-12-02, when Ikrar went from one Template (Buku Tamu) to four (Buku Tamu, Karcis, Majalah, Wastra).
>
> Updated on 2026-12-03, when Ikrar added three Templates (Layar, Cetak Biru, Herbarium). Each one follows the same shape. Now there are seven Templates.

Each **Template** is its own set of React components, CSS and fonts under `apps/spa/src/features/undangan/<template>/`. The business rules of the guest view are not in a Template. They are in shared modules and hooks in `features/undangan/`:

- `rsvp-form.ts` and `use-rsvp-form.ts`: one answer per invited Acara, the headcount clamp to the seat quota, the name on the Link Umum, and the lock after the RSVP deadline.
- `ucapan-book.ts` and `use-ucapan-book.ts`: the Ucapan list, the count, and the Ucapan form.
- `use-gift-confirmation.ts`, `use-copy-account.ts`: the Amplop statement ("I sent a gift") and the copy of an account number.
- `use-music.ts`: music that starts only when the guest presses play.

A Template takes `TemplateProps` (`actions`, `view`, `notice`) and gives only markup and style. `template-view.tsx` loads each Template as one lazy chunk, so a guest on slow data downloads only the code, CSS and fonts of the Template that their Undangan uses.

The Undangan data names its Template and its **Palet** (`template`, `palet` in `@workspace/core/undangan/schemas`). Both are plain strings in the API contract. `templates.ts` resolves them: an unknown or missing Template renders as Buku Tamu, and an unknown or missing Palet renders as the first Palet of the Template. Thus an old app version never breaks on a Template that a newer API returns.

## Considered Options

- **One configurable Template with themes (tokens, fonts, colours)** — rejected. Each Template has its own layout and its own state vocabulary (an inked line, a punched ticket, a stamped magazine coupon). Themes over one layout give the same page in different colours, and the product sells different pages.
- **Copy the form logic into each Template** — rejected. The RSVP rules (deadline, seat quota, one answer per Acara) must be the same in each Template. A copy drifts.
- **Load all Templates in one chunk** — rejected. Each Template adds about 100–200 KB of fonts and CSS. Guests on low-end phones and slow data must not pay for Templates they do not see.

## Consequences

- A new Template adds a folder, a row in `TEMPLATES` (its Palets and tier), a lazy entry in `template-view.tsx`, its catalog keys under `undangan.template.<id>`, and a Route Test for `/contoh/<id>`.
- The tier (`free`, `premium`) in `TEMPLATES` is a label for the gallery only. The API decides what a Pernikahan can use. The guest view never checks it.
- The service worker precaches only the app shell (`index.html`, the entry JS and CSS, the root icons). It does not precache Template chunks or fonts, because a precache of all files makes each guest download each Template on the first visit. It keeps each file under `/assets/` in a runtime cache when the browser first asks for it, so a repeat visit of the same Undangan also works offline.
