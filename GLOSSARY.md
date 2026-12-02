# Product

The wedding domain of Ikrar: the words that the couple, the guests and the code use for an Indonesian wedding. See [product.md](./product.md) for the vision and the business rules.

## Language

### Wedding

**Pernikahan**: One wedding on Ikrar, owned by one couple. It has two **Mempelai**, one or more **Acara**, and one **Undangan**. _Avoid_: event, project, site, wedding account

**Pemilik**: An account holder who owns a **Pernikahan**. A **Pernikahan** has one or two Pemilik with equal rights. _Avoid_: admin, user, host

**Mempelai**: One of the two people who marry in a **Pernikahan**: the **Mempelai Pria** (groom) or the **Mempelai Wanita** (bride). Each has names, a photo, and parents' names. _Avoid_: partner, spouse, person

**Acara**: One event of a **Pernikahan** at one date, time and venue, for example Akad Nikah, Pemberkatan, Resepsi or Ngunduh Mantu. _Avoid_: session, schedule, event (alone)

### Invitation

**Undangan**: The wedding website of a **Pernikahan**, made from a **Template** and the couple's data. _Avoid_: site, page, invitation card

**Template**: A fixed design for an **Undangan**, with sections that the couple can turn on, turn off and reorder. _Avoid_: theme, layout, skin

**Palet**: One of the tested colour variants of a **Template**, chosen by the couple for their **Undangan**. Each **Template** has its own Palet set. _Avoid_: cloth, colour scheme, theme

**Tamu**: A guest on the guest list of a **Pernikahan**, invited to one or more **Acara** with a seat quota. _Avoid_: visitor, invitee, contact

**Link Personal**: The unique link that opens the **Undangan** for one **Tamu**. _Avoid_: `?to=` link, name link

**Link Umum**: The one general link to an **Undangan** that is not tied to a **Tamu**, for social media. _Avoid_: public link, share link

**RSVP**: The reply of a **Tamu** about whether they attend, with a headcount up to their seat quota. _Avoid_: confirmation, response

**Ucapan**: A wish or prayer that a guest leaves on an **Undangan**. _Avoid_: comment, message, guestbook entry

**Amplop**: The part of an **Undangan** that shows the couple's payment details for digital gifts. Ikrar never holds the money. _Avoid_: wallet, payment, gift transfer

### Packages

**Paket**: What a **Pernikahan** pays for once to remove the watermark and open premium features. Without a Paket, a **Pernikahan** is on the free tier. _Avoid_: subscription, plan, license

### Journey

**Janji**: The stage before the wedding day. _Avoid_: pre-wedding

**Hari H**: The wedding day. _Avoid_: D-day, event day

**Kenangan**: The stage after the wedding day, and the photo gallery that holds its memories. _Avoid_: album, archive
