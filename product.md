# Product

<!-- impeccable:product-schema 1 -->

**Ikrar** — _Dari janji hingga kenangan_ (From the promise to the memories).

Domain terms (Pernikahan, Mempelai, Acara, Undangan, Tamu, Ucapan, Amplop…) have their definitions in [GLOSSARY.md](./GLOSSARY.md).

## Platform

web

## Vision

Ikrar is the home of an Indonesian wedding, from the first invitation to the last memory. A couple makes an elegant wedding website in minutes, invites each guest personally, and keeps the memories of the day in one place. The brand is elegant and romantic.

## Users

- **Couple (primary)**: an Indonesian bride and groom who plan their wedding. Their problem: digital invitations are hard to make look elegant, guest lists and RSVPs live in chats and spreadsheets, and the memories of the day spread across many phones. One member of the couple makes the account and invites the partner as an equal co-owner.
- **Guests (secondary)**: family, friends and colleagues of the couple, mostly on phones. Their problem: they need the correct date, time and location for each event, an easy way to reply, and an easy way to send wishes and gifts. Guests never make an account.
- **Wedding Organizers (later)**: a possible B2B channel. Not in the MVP.

Market: Indonesia first. Language: Bahasa Indonesia first, then English.

## Positioning

Two claims, in this order:

1. **Personal and private (the MVP proof).** Each Tamu gets an unguessable Link Personal. The link shows only the Acara that the Tamu is invited to, and their seat quota. The Undangan is unlisted and `noindex`, the data obeys UU PDP, and Ikrar never holds guest money.
2. **The whole journey (the long-term position).** One home from Janji to Hari H to Kenangan: invitation, RSVP, check-in at the venue, and the memories after the day. Most invitation services stop at the invitation page.

## Operating Context

- The couple works in a dashboard, mostly on a phone, over weeks before the wedding. They fill in the data, manage Tamu, and send each Link Personal with a ready `wa.me` WhatsApp message.
- Guests open the Undangan from WhatsApp or Instagram, usually inside the in-app browser of that app. Many guests are older family members (parents, grandparents). Many guests use low-end Android phones on slow or expensive mobile data.
- Bahasa Indonesia is the first language of the product. English comes next.
- Repository: one client-side SPA (`apps/spa`, Vite + React 19 + React Aria / Intent UI, PWA, `id-ID` and `en-US` i18n) and a shared `@workspace/core` package. The SPA calls an API at `VITE_API_BASE_URL`; the API is not in this repository.

## Core features

The MVP is a mobile-first web app (no native app). It covers the **Janji** stage (before the wedding) and part of **Hari H** (the wedding day).

- **Undangan (wedding website builder)**: the couple chooses a template, then fills in the data: both Mempelai (full name, nickname, photo, parents' names, child order), one or more Acara (date, time, time zone, venue, Google Maps link), love story and background music. The couple can turn sections on or off and change their order. The template controls the layout. The website is at `ikrar.id/{slug}`.
- **Tamu (guest list and RSVP)**: the couple adds guests, chooses which Acara each Tamu is invited to, and sets a seat quota per Tamu. Each Tamu gets a unique personal link. There is also one general link for social media. The couple sends invitations with a ready `wa.me` WhatsApp message. Guests send an RSVP from the Undangan.
- **Ucapan (wishes)**: guests leave wishes and prayers on the Undangan. They show immediately. The couple can hide or delete them.
- **Amplop (digital gifts, display only)**: the Undangan shows the couple's bank account numbers, e-wallet numbers and QRIS image. Guests pay the couple directly and can confirm "I sent a gift".
- **Packages**: a free tier with an Ikrar watermark, and one-time paid packages per wedding. Ikrar takes package payments through an Indonesian payment gateway (QRIS, virtual account, e-wallet).

### Later (roadmap, not in the MVP)

- **Janji**: Rencana (budget, checklist, vendor list, countdown).
- **Hari H**: QR check-in at the venue with a live headcount; Ucapan on a screen at the venue; gift registry.
- **Kenangan** (after the wedding): official photo gallery, guest photo uploads by QR code, video highlights; Terima kasih (thank-you messages to all guests); Anniversary reminders.
- Wedding Organizer accounts, custom domains, automatic sending through the WhatsApp Business API.

## Business rules

### Wedding and owners

- One account holder makes a Pernikahan and can invite the partner as co-owner. Both owners have equal rights. An owner can leave, but cannot remove the other owner.
- A couple has one Pernikahan.
- A Pernikahan has exactly two Mempelai: one Mempelai Pria (groom) and one Mempelai Wanita (bride). This follows Indonesian marriage law.
- A Pernikahan has one or more Acara (for example Akad Nikah, Pemberkatan, Resepsi, Ngunduh Mantu). Each Acara has its own date, time, time zone (WIB, WITA or WIT), venue and map link.

### Undangan

- The couple can edit the Undangan at any time after publish. Links never change. A changed Acara shows an "updated" (Diperbarui) mark.
- An Undangan is unlisted and `noindex` by default, because it shows parents' names and locations. The couple can switch the whole Undangan off.
- Lifetime: on the free tier, the Undangan stays online until 30 days after the last Acara. On a paid package, it stays online until 1 year after the last Acara. After that, the page shows a closed message, and the data stays in the couple's dashboard.
- The free tier shows an Ikrar watermark and has a limit on the number of Tamu with personal links (for example 50). A paid package removes the watermark and opens premium templates, more Tamu, music upload and the longer lifetime. The couple can upgrade at any time. Exact prices are not in this document.

### Tamu and RSVP

- Guests never log in. A Tamu uses their personal link. Someone on the general link types a name.
- A personal link is unique and cannot be guessed. Each RSVP and Ucapan from a personal link connects to that Tamu. A name in the URL never identifies a Tamu.
- A Tamu sees only the Acara they are invited to. The general link shows only the Acara that the couple marks as public.
- The RSVP headcount cannot be more than the seat quota of the Tamu.
- A Tamu can change their RSVP until the RSVP deadline. The couple sets the deadline; the default is 3 days before the first Acara. After the deadline, only the couple can change an RSVP.

### Ucapan

- An Ucapan shows on the Undangan immediately. A basic word filter blocks clear abuse. The couple can hide or delete any Ucapan.

### Money

- Ikrar never holds, processes or pays out guest money. Amplop only shows the couple's payment details. A guest's "I sent a gift" confirmation is a statement by the guest, not proof of payment.
- The only money Ikrar takes is the couple's payment for a package.

### Personal data

- Indonesia's Personal Data Protection Law (UU PDP No. 27/2022) applies.
- The couple can export and delete all data of their Pernikahan, including Tamu, RSVP and Ucapan.
- Ikrar uses guest data only for that Pernikahan, and never for marketing.

## Non-goals

- Holding or processing guest money.
- A free drag-and-drop editor. Templates control the layout.
- A vendor marketplace or vendor booking.
- Events that are not weddings (birthdays, khitanan, aqiqah).
- Printed invitations.
- A social network or a public feed of weddings.
- Native iOS or Android apps.

## Success metrics

- **North star**: number of published Undangan that get at least one RSVP.
- **Activation**: ≥ 40% of new couples publish an Undangan within 7 days of sign-up.
- **Guest engagement**: ≥ 50% of Tamu with a personal link send an RSVP.
- **Revenue**: ≥ 10% of published Pernikahan buy a paid package.
- **Growth loop**: ≥ 20% of new couples first came from an Undangan that they saw as a guest.
- **Validation goal**: 100 published Undangan in the first 3 months after launch.

## Brand Commitments

- Name: **Ikrar**. Tagline: _Dari janji hingga kenangan_.
- Personality: elegant and romantic (from the Vision).
- The journey names Janji, Hari H and Kenangan are part of the brand language.
- Logo: two interlocked ivory rings on garnet bookcloth (`#6b1f2a`). The source is `apps/spa/public/favicon.svg`. No wordmark, color system or voice guide exists yet.

## Evidence on Hand

- No real couples, Undangan, Templates, wedding photos, testimonials, reviews, press or usage numbers exist yet. Future work must not invent them. Sample content must look like sample content.
- The favicon, PWA icons and `og.png` in `apps/spa/public/` use the Ikrar logo. Regenerate the icons from `favicon.svg` with `bun spa pwa-assets:gen`. The screenshots in `apps/spa/public/` still come from the "Bulletproof React.js 19 Template". They are not Ikrar brand assets.
- The current `apps/spa/DESIGN.md` and `.impeccable/design.json` record the visual world of that template ("instrument blue on a calibration bench"). They are not an Ikrar visual direction.
- Package prices are not decided.

## Product Principles

1. **Each guest is personal.** A Tamu sees their own name, their own Acara and their own seat quota. Never a generic page when a Link Personal exists.
2. **Private by default.** Unlisted, `noindex`, minimum data, UU PDP rights for the couple. Privacy is a feature, not a setting.
3. **The guest never works hard.** No account, no login, a few taps to RSVP, on any phone and in any in-app browser.
4. **Honest about money.** Amplop only shows payment details. Never show a gift confirmation as proof of payment.
5. **The Undangan is the growth loop.** Each Undangan is the first contact with Ikrar for a future couple, so its quality sells the product.

## Accessibility & Inclusion

- Standard: WCAG 2.2 level AA for the couple dashboard and the Undangan.
- Older guests: text must be large and easy to read, contrast must be clear, and the RSVP must be simple. Templates cannot make text too small or too light to read.
- Low-end phones and slow data: the Undangan must load fast. Photos, music and fonts must not block the first view of names, dates and venue.
- In-app browsers: the Undangan must work fully in the WhatsApp and Instagram in-app browsers.
- Keyboard and screen-reader use stays possible through React Aria Components.
