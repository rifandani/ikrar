---
name: Ikrar
description: The Undangan as the couple's guestbook — a ruled folio page on bookcloth, answered in blue ink
colors:
  page: "#f3f5f7"
  rule: "#b9cfe7"
  margin: "#d6453d"
  ink: "#1f3fa8"
  ink-deep: "#19348c"
  ink-black: "#1d2028"
  set: "#17181c"
  quiet: "#414d6b"
  alert: "#b3232b"
  print-white: "#ffffff"
  cloth-garnet: "#6b1f2a"
  cloth-garnet-lift: "#7d2a36"
  cloth-jade: "#0f4d3f"
  cloth-jade-lift: "#1b5f4f"
  cloth-indigo: "#22305c"
  cloth-indigo-lift: "#2f3f70"
  cloth-plum: "#4a2340"
  cloth-plum-lift: "#5c3151"
typography:
  display:
    fontFamily: "Bodoni Moda, Bodoni 72, Didot, serif"
    fontSize: "clamp(44px, 11.5vw, 60px)"
    fontWeight: 500
    lineHeight: "64px"
    letterSpacing: "-0.01em"
  display-and:
    fontFamily: "Bodoni Moda, Bodoni 72, Didot, serif"
    fontSize: "clamp(44px, 11.5vw, 60px)"
    fontWeight: 400
    lineHeight: "64px"
  headline:
    fontFamily: "Bodoni Moda, Bodoni 72, Didot, serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: "32px"
  quote:
    fontFamily: "Bodoni Moda, Bodoni 72, Didot, serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: "32px"
  hand:
    fontFamily: "Patrick Hand, Segoe Print, Bradley Hand, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: "32px"
  body:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Noto Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: "32px"
  label:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Noto Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1
rounded:
  none: "0px"
  sheet: "2px"
spacing:
  hairline-gap: "4px"
  cloth-edge: "12px"
  choice-gap: "24px"
  pitch: "32px"
  cloth-top-wide: "48px"
  margin-x: "44px"
  margin-x-wide: "64px"
  gutter: "60px"
  gutter-wide: "88px"
  edge: "20px"
  edge-wide: "64px"
  book-gap: "12px"
  book-gap-wide: "24px"
  book-max: "720px"
  section-gap: "64px"
  section-gap-wide: "96px"
  landing-max: "1264px"
components:
  stamp:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.print-white}"
    typography: "{typography.label}"
    rounded: "{rounded.sheet}"
    padding: "0 24px"
    height: "48px"
  stamp-hover:
    backgroundColor: "{colors.ink-deep}"
    textColor: "{colors.print-white}"
  pen-link:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    height: "32px"
  tick-box:
    backgroundColor: "{colors.page}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    size: "22px"
  field:
    textColor: "{colors.ink}"
    typography: "{typography.hand}"
    rounded: "{rounded.none}"
    padding: "0 8px"
    height: "32px"
  stepper-button:
    backgroundColor: "{colors.page}"
    textColor: "{colors.set}"
    rounded: "{rounded.none}"
    size: "28px"
  sheet:
    backgroundColor: "{colors.page}"
    textColor: "{colors.set}"
    typography: "{typography.body}"
    rounded: "{rounded.sheet}"
    padding: "32px 20px 32px 60px"
  ribbon:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.page}"
    width: "36px"
    height: "76px"
  slip:
    backgroundColor: "{colors.page}"
    textColor: "{colors.set}"
    padding: "32px 20px 32px 24px"
    width: "280px"
  cover-label:
    backgroundColor: "{colors.page}"
    textColor: "{colors.set}"
    padding: "32px 24px"
    width: "440px"
  cover-label-offer:
    backgroundColor: "{colors.page}"
    textColor: "{colors.set}"
    rounded: "{rounded.sheet}"
    padding: "32px 48px"
  wordmark:
    textColor: "{colors.page}"
    typography: "{typography.headline}"
  language-button:
    textColor: "{colors.page}"
    typography: "{typography.body}"
    padding: "0 4px"
    height: "32px"
    width: "36px"
  swatch:
    backgroundColor: "{colors.cloth-garnet}"
    textColor: "{colors.page}"
    rounded: "{rounded.sheet}"
    padding: "8px"
    height: "88px"
  swatch-wide:
    padding: "10px"
    height: "112px"
---

# Design System: Ikrar

## Overview

**Creative North Star: "The Buku Tamu"**

The Undangan is the couple's guestbook. The guest opens it at the one ruled line that already carries their name, and they answer on that line. Each section is a folio page. The pages lie on bookcloth. A silk ribbon marks the sections. The couple's names are set in high-contrast type. Facts are in a plain sans. People's words are in blue ballpoint print.

The system is quiet and exact. Every line of text sits on the blue ruling, so the page reads as one sheet of paper and not as a stack of cards. The ink carries state: a blank line, an inked line, a tick, a strike-through. The guest reads on a phone, often in a WhatsApp or Instagram in-app browser, often on slow data. The first viewport is the guest's own page, with the answer action on it. There is no cover gate.

The world refuses the category look: the "Kepada Yth. / Buka Undangan" gate, floral corners, gold script, and gold foil. It is faith-neutral and adat-neutral. It must look complete with no photos.

### Scope

This system is the first Undangan Template ("Buku Tamu"), the quiet Ikrar frame (the colophon on the free tier and the closed-book cover), and the public landing page at `/`. All tokens live on the Template root (`.bt`) and the popover slip (`.bt-slip`), not on `:root`. The landing page root is `.bt.lp`: it uses the same `.bt` tokens and Buku Tamu components, and its own `.lp` classes add only layout and the landing components. Other SPA surfaces (login, the master design catalog at `/master-design`, the future couple dashboard) use the Intent UI components in `src/components/ui`. Their tokens in `src/styles/globals.css` are drawn from this palette, type, radius, and shadow vocabulary (see **App Chrome** under Components). The Undangan and the landing page keep their own `.bt` tokens and do not use the Intent UI components.

**Key Characteristics:**

- One cool white folio page with blue ruling and a red double margin, on a woven bookcloth.
- A 32px ruling pitch that is also the baseline grid for all text.
- Three type voices: Bodoni Moda for names and headings, system sans for facts, Patrick Hand for people's writing.
- Blue ink is the one accent. It marks what the guest wrote and what the guest can do.
- Paper objects (sheet, print, slip, label) cast soft shadows on the cloth. Nothing else has depth.
- The only arrival motion is the guest's name inking itself once.
- On the landing page, the cloth that the visitor picks re-covers the whole page. That is the one interactive transition of the world.

## Colors

The palette is stationery: a fixed paper-and-ink set on a bookcloth that the couple chooses.

### Primary

- **Ballpoint Blue** (ink): The guest's ink. Use it for handwritten names and entries, ticks, the strike-through on a declined Acara, the primary stamp, pen links, focus rings, and the caret. The ribbon is Ballpoint Blue on every cloth except indigo.
- **Pressed Blue** (ink-deep): The stamp in its hover state only.

### Secondary

- **Garnet Bookcloth** (cloth-garnet) with **Garnet Lift** (cloth-garnet-lift): The default cover cloth. The lift tone is the pocket flap and the scrollbar thumb.
- **Jade Bookcloth** (cloth-jade, cloth-jade-lift), **Indigo Bookcloth** (cloth-indigo, cloth-indigo-lift), **Plum Bookcloth** (cloth-plum, cloth-plum-lift): The other tested cloths. On indigo, the ribbon changes to Correction Red so it shows against the blue cloth.

### Tertiary

- **Margin Red** (margin): The two thin vertical lines of the double margin. It is a ruling color, not a text color.
- **Correction Red** (alert): Alert status text, the "Diperbarui" margin note, and the ribbon on indigo cloth.

### Neutral

- **Folio White** (page): The page, the slip, the cover label, and text that sits directly on the cloth (pocket title, notice, colophon).
- **Ruling Blue** (rule): The horizontal ruling, one 1px line per pitch.
- **Set Black** (set): Printed text, box strokes, and stepper strokes.
- **Ink Black** (ink-black): The second pen, for a black-ink entry.
- **Faded Ink** (quiet): Labels, dates under entries, folio numbers, row numbers, placeholders, and quiet status.
- **Print White** (print-white): The photo-print border, the QRIS mat, and the stamp label.

### Named Rules

**The Fixed Page Rule.** The couple chooses only the cloth. Page, ruling, margin, and ink never change, so contrast is tested once and stays tested.

**The Ink Is State Rule.** State has one carrier: ink on the line. A blank line means no answer, an inked tick means an answer, and a strike-through in Ballpoint Blue means "Tidak hadir". Do not add badges or colored chips for the same state.

**The Re-Cover Rule.** On the landing page, the cloth that the visitor picks re-covers the whole page: the cloth ground, the pocket mouth and flap, and the ribbon change their background-color in 0.6s with the ease-out curve (`cubic-bezier(0.16, 1, 0.3, 1)`). The page, ruling, and ink do not change. Under `prefers-reduced-motion` the change is instant.

## Typography

**Display Font:** Bodoni Moda (with Bodoni 72, Didot, serif), self-hosted variable woff2, weights 400–900, roman and italic. **Body Font:** system-ui stack (with -apple-system, Segoe UI, Roboto, Noto Sans). **Hand Font:** Patrick Hand (with Segoe Print, Bradley Hand), self-hosted woff2, weight 400.

**Character:** Set type for the couple, plain type for facts, neat print for people. Bodoni Moda gives the names the weight of a printed title page. Patrick Hand reads as a careful guest with a ballpoint, not as a script.

The font files are in `src/features/undangan/assets/fonts`, split into latin and latin-ext subsets. They came from Google Fonts through `impeccable font-fetch`. Their `@font-face` rules are in `src/styles/fonts.css`, which `globals.css` loads, so every surface can use them.

### Hierarchy

- **Display** (500, clamp(44px, 11.5vw, 60px), 64px line = two pitches, -0.01em): The couple's names on page one and the nicknames on the Mempelai page. The ampersand uses **Display-and** (italic, 400).
- **Headline** (600, 24px, 32px): Page titles, full names, Acara names, the pocket title, and the cover title.
- **Body** (400, 18px, 32px): Dates, times, venues, addresses, labels, and status. Use 600 for the Acara name in a guest row and for venue names.
- **Hand** (400, 24px, 32px): The guest's name, guest-written Ucapan, the headcount value, and text that a guest types into a field.
- **Quote** (Bodoni Moda italic, 18px, 32px): The optional opening quote and the colophon tagline.
- **Label** (600, 18px, line-height 1): The stamp button only.

### Named Rules

**The Three Sizes Rule.** A page uses three sizes only: 18px, 24px, and the display clamp. Make hierarchy with face and weight, not with new sizes.

**The Hand Is For People Rule.** Patrick Hand is only for names and words that a person wrote. Never use it for dates, times, venues, amounts, or account numbers.

**The No Eyebrow Rule.** A heading starts on its own line with no small label above it. This applies to the Undangan and to the landing page. Put context in the heading or in the line after it.

The landing page uses the same ramp. Its headline and section titles are **Display** (500, the display clamp, 64px line). The contents part names are **Headline** in italic at 500. The wordmark is **Headline** with 0.02em tracking.

## Layout

The page is a single column, max 720px, centered on the cloth. On a phone the cloth shows as a 12px edge and the sheets fill the screen. Sheets stack with a 12px gap (24px at 640px and wider) so the cloth shows between pages.

Each sheet has a left gutter for the double margin: the first margin line sits at 44px, the text starts at 60px, and the right edge is 20px. At 640px and wider these become 64px, 88px, and 64px, and the book gets 48px of cloth above it. Row numbers sit in the margin gutter, right-aligned against the red line. The folio number sits at the bottom right of each sheet.

The ruling pitch is 32px. Every line-height is 32px or a multiple of it. A blank line between groups is one pitch (`bt-gap`). The ruling is shifted up by 7px so the text baselines sit on the lines.

Fixed elements: the ribbon hangs from the top edge at the right of the book column, and the music toggle sits at the bottom right. Both align to the 720px column, with a 16px minimum inset.

The landing page is wider than the book. Its top line, first viewport, and body share a 1264px max column with a 12px side edge on a phone and 32px at 640px and wider. On a phone it is one column: the top line, the cover label with the stamp, the swatch rack, then the sample sheet. At 1024px and wider the first viewport has two columns: the cover label and swatch rack on the left (flexible), and the sample sheet on the right (max 600px), with a 64px column gap. The body starts 96px below the first viewport (128px at 1024px) and its sections stack with a 64px gap (96px at 1024px). The contents page and the pocket sit side by side at 1024px. The closing label is centered 96px below the body, and the footer sits on the cloth under it. Sheets on the landing page do not run off the screen, so all their corners are 2px.

### Named Rules

**The Cloth Ground Rule.** The landing page is page-on-cloth, like the Undangan. The bookcloth is the page ground. Every block of content is a folio sheet, a cover label, or Folio White text set directly on the cloth. There is no white page background and no card.

**The Pitch Rule.** Spacing in the reading flow is one pitch (32px) or a multiple. If an element does not land on the ruling, fix the element, not the ruling.

## Elevation & Depth

Depth is physical. Paper lies on cloth, and a few paper objects lie on paper or over the book. Each paper object has a short contact shadow and a long soft drop. The page itself is flat; there are no raised panels on the page.

### Shadow Vocabulary

- **Sheet on cloth** (`box-shadow: 0 1px 2px rgb(0 0 0 / 0.25), 0 12px 28px -12px rgb(0 0 0 / 0.45)`): Every folio sheet.
- **Cover label** (`box-shadow: 0 10px 24px -10px rgb(0 0 0 / 0.5)`): The label on the closed-book cover.
- **Pasted print** (`box-shadow: 0 1px 2px rgb(0 0 0 / 0.2), 0 6px 14px -6px rgb(0 0 0 / 0.35)`): Photo prints on the Mempelai page.
- **Loose slip** (`box-shadow: 0 1px 2px rgb(0 0 0 / 0.2), 0 18px 36px -12px rgb(0 0 0 / 0.5)`): The section list that the ribbon opens.
- **Music card** (`box-shadow: 0 1px 2px rgb(0 0 0 / 0.2), 0 8px 20px -8px rgb(0 0 0 / 0.45)`): The fixed music toggle.
- **Ribbon** (`box-shadow: 0 2px 6px rgb(0 0 0 / 0.3)`): The silk ribbon.
- **Swatch at rest** (`box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.3), inset 0 -14px 18px -12px rgb(0 0 0 / 0.4), 0 1px 2px rgb(0 0 0 / 0.25), 0 12px 28px -12px rgb(0 0 0 / 0.45)`): A cloth swatch on the landing page. It is a cut of cloth, so it uses the sheet shadow with an inner edge and a shaded fold.
- **Swatch selected** (the same insets, then `0 1px 2px rgb(0 0 0 / 0.25), 0 20px 32px -14px rgb(0 0 0 / 0.55)`): The selected swatch, lifted 8px.

### Named Rules

**The Paper On Cloth Rule.** Only a paper, silk, or cloth-swatch object casts a shadow. Buttons, fields, and boxes on the page are flat.

## Shapes

Paper has almost square corners: 2px on sheets, the stamp, and the music card. The first sheet on a phone is square at the top, because it runs off the top of the screen. Fields, tick boxes, and stepper buttons are fully square with a 1.5px Set Black stroke (fields use a 1px Faded Ink inset line).

Recurring silhouettes:

- **Ribbon tail**: a 36px strip with a V-notch cut at the bottom (`polygon(0 0, 100% 0, 100% 100%, 50% 84%, 0 100%)`).
- **Pocket flap**: a cloth-lift band with a V cut, under the Amplop sheet, so the sheet looks tucked into the back cover.
- **Photo corners**: two cloth-colored triangles (22px) at the top-left and bottom-right of each print. The print turns 2deg.
- **Cover label**: a double rule, a 1.5px border plus a 1px outline inset 7px.

The page ruling is drawn with repeating linear patterns. On the Undangan the cloth weave is also a repeating linear pattern. On the landing page the ground and the swatches use a woven raster, `src/features/landing/assets/bookcloth-weave.webp` (a 240px seamless plain-weave tile of white and black alpha that lies over the cloth colour; procedural, provenance in its `.json` sidecar). Both are texture, not color fills.

### Named Rules

**The Near-Square Rule.** No radius above 2px. Pills and soft rounded cards do not exist in this book.

## Components

### Buttons

- **Stamp (primary):** Ballpoint Blue fill, Print White label at 600 18px, 48px high, 24px side padding, 2px corners, 8px vertical margin. One stamp per form: "Simpan jawaban", "Tulis di buku tamu", and the gift form.
- **Hover / Press:** Fill changes to Pressed Blue in 0.2s. On press the stamp scales to 0.98.
- **Pen link (secondary):** Ballpoint Blue 600 text with a 1.5px underline at 5px offset. The underline thickens to 2.5px on hover. It can lead with an 18px line icon. Use it for "Buka peta", "Salin nomor", "Ganti nama", the section list, and the music toggle.

### Tick Boxes (Hadir / Tidak hadir)

- **Style:** A 22px square, 1.5px Set Black stroke, Folio White fill, label in body text, 10px gap. Choices sit on one line with a 24px gap and wrap when narrow. The hit area extends 6px up and down and 8px left and right.
- **State:** When selected, a hand-drawn tick (26px SVG, 2.4 stroke) draws itself in Ballpoint Blue in 0.35s. "Tidak hadir" also strikes through the Acara title. Focus puts a 2px Ballpoint Blue ring around the box. Disabled boxes take a Faded Ink stroke.

### Inputs / Fields

- **Style:** Transparent on the ruling, a 1px Faded Ink inset line, square, 8px side padding, one pitch high. Text is Hand in Ballpoint Blue, so typing looks like writing. Textareas grow with content (three lines for Ucapan).
- **Focus:** 2px Ballpoint Blue outline and a light blue wash (`rgb(31 63 168 / 0.05)`).
- **Error:** A light red wash (`rgb(179 35 43 / 0.06)`) and a Correction Red status line under the form.

### Headcount Stepper

- **Style:** Two 28px square buttons with a 1.5px Set Black stroke and minus and plus icons, with the value between them in Hand. The hit area extends 8px. After it: "dari N kursi" in Faded Ink.

### Navigation (Ribbon and Slip)

- **Ribbon:** A fixed silk bookmark at the top right of the book, with an open-book icon in Folio White. It grows from 76px to 88px on hover and while the slip is open. Focus uses a Folio White ring inset 5px.
- **Slip:** A ruled loose sheet (280px max) that lists the sections as pen links. It has the ruling but no margin.

### Folio Sheet (signature)

The container for every section. Folio White, ruled, double red margin, 2px corners, the sheet shadow, and a folio number at the bottom right. Rows inside it number in the margin. Headings start on the first ruled line with no label above them.

### Amplop Pocket

The back cover. The title and intro sit directly on the cloth in Folio White, and one sheet sits in the pocket above a cloth-lift flap. Account numbers are Body at 24px with tabular numbers and 0.02em tracking.

### Ucapan Entries

An unnumbered list on the ruling, one blank pitch between entries. Each entry is the writer's name and message in Hand, then the date in Faded Ink. A new entry inks itself in once (0.9s).

### Closed Cover and Colophon

When the Undangan is closed or off, the book shows only its cloth with a centered cover label (440px max) and a short message. On the free tier, the colophon sits on the cloth under the last page: one Folio White line with an underlined link, and the tagline in Bodoni italic.

### Landing Page Components

The landing page at `/` reuses the Stamp, Pen Link, Folio Sheet, Tick Boxes, Fields, Headcount Stepper, Amplop Pocket, and Cover Label as they are. The components below are added by the landing page.

#### Top Line

A thin line on the cloth, 64px minimum height, in the 1264px column. The Bodoni wordmark "Ikrar" (Headline, 600, 24px, 0.02em tracking) sits at the left in Folio White and links home. At the right: the ID and EN language buttons, then a "Masuk" link. The language buttons are 600 18px text, 36px minimum wide and one pitch high, with no fill. The active language is Folio White with a 1.5px underline at 5px offset; the other is Folio White at 78% opacity and goes full on hover. "Masuk" is a pen link in Folio White on the cloth: 600 text, 1.5px underline that thickens to 2.5px on hover. Focus rings on the cloth are Folio White.

#### Cover Label (offer panel)

The cover label from the closed cover, used as the offer panel in the first viewport: Folio White, the double rule (1.5px border plus a 1px outline inset 7px), 2px corners, and the cover-label shadow. It is left-aligned, 32px top and bottom padding, 20px side padding on a phone and 48px at 640px and wider. It holds the Display headline, one offer paragraph (60ch max), then the stamp "Buka contoh undangan" and a pen link in one wrapping row with a 24px gap. The closing section uses the centered cover label at 520px max with the same stamp.

#### Cloth Swatch Rack

A radio group of the four cloths (garnet, jade, indigo, plum), set on the cloth under the cover label. The group label is 600 body text and the hint is body text at 86% Folio White, both directly on the cloth. The swatches sit in one row with a 12px gap, 112px max wide each. Each swatch is a cut of its cloth with the weave pattern, 2px corners, the swatch shadow, and its name in 600 Folio White at the bottom left. It is 88px high with 8px padding on a phone, 112px high with 10px padding at 640px and wider.

- **Hover:** An unselected swatch lifts 3px.
- **Selected:** The swatch lifts 8px, takes a 2px Folio White outline at 3px offset, and its shadow deepens.
- **Focus:** A 2px dashed Folio White outline at 5px offset, so focus and selection never look the same.
- **Motion:** Lift and shadow move in 0.3s with the ease-out curve. No transition under `prefers-reduced-motion`.

#### Sample Sheet

A live folio sheet in the first viewport: the couple's nicknames in Display, the date, a blank pitch, then the real Undangan guest row (the guest's name in Hand, the Acara with tick boxes, and the stamp "Simpan jawaban"). A non-interactive ribbon tail (36px by 76px, V-notch, no shadow) hangs inside the sheet at the top right, 16px from the edge (32px at 640px and wider), and takes the ribbon tone of the chosen cloth. The folio number is 1. Under the sheet, a Folio White caption on the cloth says that it is a sample.

The guest's name inks word by word. Each word is a `.bt-ink-word` span. At rest every word shows in pale ink (a mask at 38%), so the full name is always readable, also when it wraps on a phone. When 30% of the sheet is in view, a hard-edge mask sweeps each word to full ink in 0.45s, one word after the other (0.2s stagger). Under `prefers-reduced-motion` the name shows fully inked.

#### Guest Ledger

A folio sheet that shows the couple's guest list. A Display title and a 60ch paragraph come first. The list is a real table: guest name (Hand), Acara, seats, private link (`…/code`), and answer.

- **Desktop (1024px and wider):** A table with column heads in Faded Ink and 16px between cells.
- **Phone:** Each guest is a stack of lines. The name is on the first line. Acara, seats, and link follow on one line, separated by a Faded Ink " · ". The answer is on the next line.
- **Row numbers** sit in the margin gutter in Faded Ink, tabular, right-aligned against the red line.
- **Answers are ink:** an attending answer is Hand in Ballpoint Blue with a hand-drawn tick (24px, 2.4 stroke). A declined Acara has a 2px Ballpoint Blue strike-through. A row with no answer shows a Faded Ink "Belum menjawab". The visitor's own row reflects the answer from the sample sheet, and that answer inks in once.
- **Sample label:** A Faded Ink line under the table says that the names are sample names, not real guests.

Under the table, a Headline privacy title and a short list. Each item has a 24px indent with a short 12px dash marker and a 70ch max measure.

#### Contents Page

A folio sheet that reads as a book's contents page. A Display title, then one part per phase: the part name in Headline italic (500) and a Faded Ink note after an em dash. Each entry is one line: the item name, a dotted leader (2px dotted Faded Ink, aligned near the baseline), and a status word. Items that exist now ("sekarang") have a 600 name and a 600 Set Black status. Items that come later ("segera") have a Faded Ink status. Some "now" items have one Faded Ink note line under them.

#### Pocket (money section)

The Amplop Pocket reused for prices and payment: the title and intro in Folio White on the cloth, one sheet in the pocket with Headline tier names and Faded Ink payment and price lines, and the cloth-lift flap. On the landing page, the pocket sheet has 2px corners at the bottom only. The pocket mouth and flap follow the chosen cloth with the Re-Cover transition.

#### Closing Label and Footer

The closing section is the centered cover label (520px max) with a Headline title, one paragraph, and the stamp. The footer sits on the cloth: the Bodoni wordmark (600, 24px, 0.02em tracking) in Folio White and the tagline in Bodoni italic, centered, with 64px above and 48px below.

### App Chrome (Intent UI)

The login page, the master design catalog, and later the couple dashboard use the Intent UI components. They are Operate surfaces, so they keep familiar controls, but they speak the Ikrar vocabulary through the tokens in `src/styles/globals.css`:

- **Colors:** background is Folio White, text is Set Black, and cards and overlays are Print White. Primary is Garnet Bookcloth with Folio White text, so the chrome reads as the Ikrar cover. Secondary and accent are a Ruling Blue tint (`#dbe6f2`) with Set Black text. Borders are Ruling Blue, field strokes are a Faded Ink tone, and muted text is Faded Ink. The focus ring stays Ballpoint Blue. The sidebar ground is Garnet Bookcloth with the weave raster and Folio White text.
- **Status colors are cloths:** success is Jade, info is Indigo, warning is Plum, and danger is Correction Red. Each has a light wash of the same color for subtle fills. Do not add colors from outside this palette for status. Charts use garnet, ink, jade, plum, and indigo.
- **Dark mode:** the same book at night. Set Black ground, Ink Black cards, Folio White text, and lifted cloth tones (garnet `#8e3241`, jade `#1b6f5b`, plum `#7a3d6a`) so fills keep their contrast. The sidebar keeps its cloth.
- **Type:** body is the system sans. `font-display` (Heading, page and section titles) is Bodoni Moda. `font-hand` (Patrick Hand) is available for people's words only.
- **Shape:** every `rounded-*` step up to `rounded-4xl` is 2px. `rounded-full` stays only for true circles (avatar, radio, switch, progress ring). Badges are near-square by default.
- **Depth:** `shadow-xs` and `shadow-sm` are none, so controls are flat. Larger shadows are the Loose Slip and Sheet shadows, for popovers, menus, dialogs, and sheets.
- **Nav groups:** group names in the catalog sidebar are Headline italic, not small uppercase labels. The active link is Folio White 600 with the 1.5px underline at 5px offset, like the active language button.

## Do's and Don'ts

### Do:

- **Do** put every line of text on the 32px ruling; use one blank pitch to separate groups.
- **Do** keep Ballpoint Blue (#1f3fa8) for the guest's ink and the guest's actions only.
- **Do** let the couple change only the cloth (garnet, jade, indigo, plum); keep the page and ink fixed.
- **Do** show state with ink on the line: tick, inked name, or strike-through.
- **Do** keep each page to three type sizes: 18px, 24px, and the display clamp.
- **Do** keep the name-inking reveal as the only arrival motion, and remove it under `prefers-reduced-motion`.
- **Do** make the book look complete with no photos and no opening quote.
- **Do** set the landing page on the cloth, like the Undangan; put content on folio sheets, cover labels, or Folio White text on the cloth.
- **Do** let the visitor's cloth choice re-cover the landing page with one 0.6s background-color transition, and remove it under `prefers-reduced-motion`.
- **Do** ink the landing page's guest name word by word from pale ink, once, when the sample sheet is in view; never clip a wrapped name mid-line.
- **Do** label sample data as a sample: the caption under the sample sheet and the line under the guest ledger.

### Don't:

- **Don't** use Patrick Hand for dates, times, venues, or account numbers.
- **Don't** add a cover gate ("Kepada Yth. / Buka Undangan"), floral corners, gold script, or gold foil.
- **Don't** put cards, pills, or radii above 2px on the page.
- **Don't** add color-fill gradients; the only patterns are the cloth weave and the page ruling.
- **Don't** add shadows to buttons, fields, or boxes on the page.
- **Don't** autoplay music.
- **Don't** use the Intent UI components in the Undangan or the landing page; they use the `.bt` components.
- **Don't** put eyebrow labels (small text above a heading) on the Undangan or the landing page.
- **Don't** show sample guests, names, or answers without a label that says they are a sample.
