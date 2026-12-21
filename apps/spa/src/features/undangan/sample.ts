import type {
  MempelaiSchema,
  UndanganViewSchema,
} from "@workspace/core/undangan/schemas";

import dimasPortrait from "@/features/undangan/assets/sample/portrait-dimas.svg";
import rinaPortrait from "@/features/undangan/assets/sample/portrait-rina.svg";
import type { TemplateId } from "@/features/undangan/templates";

export type SampleLink = "personal" | "umum";

export type SampleState = "open" | "locked" | "closed" | "off";

export interface SampleOptions {
  readonly link: SampleLink;
  readonly state: SampleState;
  readonly template: TemplateId;
  readonly palet: string;
  readonly tier: "free" | "paid";
  readonly photos: boolean;
}

const sampleUcapan = [
  {
    id: "u6",
    name: "Tante Wulan",
    message:
      "Selamat menempuh hidup baru, Rina dan Dimas. Semoga rumah tangga kalian penuh kasih, sabar, dan selalu saling menjaga.",
    createdAt: "2026-11-30T19:12:00+07:00",
  },
  {
    id: "u5",
    name: "Fajar & Nadia",
    message: "Bahagia selalu! Sampai jumpa di resepsi.",
    createdAt: "2026-11-29T08:40:00+07:00",
  },
  {
    id: "u4",
    name: "Keluarga Pak Hendra",
    message:
      "Semoga menjadi keluarga yang sakinah, mawaddah, warahmah. Doa terbaik dari kami sekeluarga.",
    createdAt: "2026-11-27T21:05:00+07:00",
  },
  {
    id: "u3",
    name: "Teman kantor Dimas",
    message: "Selamat, Bro! Akhirnya. Langgeng sampai kakek nenek.",
    createdAt: "2026-11-26T12:30:00+07:00",
  },
  {
    id: "u2",
    name: "Bu Ratna",
    message: "Selamat ya, Nak. Ibu ikut bahagia.",
    createdAt: "2026-11-25T16:02:00+07:00",
  },
  {
    id: "u1",
    name: "Sekar",
    message:
      "Dari teman sebangku SMA sampai hari ini. Aku bangga sekali padamu, Rina.",
    createdAt: "2026-11-24T10:15:00+07:00",
  },
] as const;

const rina: MempelaiSchema = {
  role: "wanita",
  fullName: "Rina Kartika Sari",
  nickname: "Rina",
  father: "Bapak Agus Santoso",
  mother: "Ibu Lestari",
  childOrder: "Putri kedua",
};

const dimas: MempelaiSchema = {
  role: "pria",
  fullName: "Dimas Prasetyo",
  nickname: "Dimas",
  father: "Bapak Bambang Hartono",
  mother: "Ibu Sri Wahyuni",
  childOrder: "Putra pertama",
};

const withoutPhotos = [rina, dimas] as const;

const withPhotos = [
  { ...rina, photoUrl: rinaPortrait },
  { ...dimas, photoUrl: dimasPortrait },
] as const;

export const makeSampleView = ({
  link,
  palet,
  photos,
  state,
  template,
  tier,
}: SampleOptions): UndanganViewSchema => ({
  slug: "contoh",
  status: state === "closed" || state === "off" ? state : "open",
  tier,
  template,
  palet,
  openingQuote: {
    text: "Dan cinta itu tumbuh dari janji yang dijaga setiap hari.",
    source: "Kutipan pilihan mempelai",
  },
  mempelai: photos ? withPhotos : withoutPhotos,
  acara: [
    {
      id: "akad",
      name: "Akad Nikah",
      startsAt: "2027-02-14T08:00:00+07:00",
      endsAt: "2027-02-14T10:00:00+07:00",
      timeZone: "WIB",
      venueName: "Masjid Al-Ikhlas",
      address: "Jl. Melati No. 12, Coblong, Bandung",
      mapsUrl: "https://maps.google.com/?q=Jl.+Melati+No.+12+Bandung",
    },
    {
      id: "resepsi",
      name: "Resepsi",
      startsAt: "2027-02-14T11:00:00+07:00",
      endsAt: "2027-02-14T14:00:00+07:00",
      timeZone: "WIB",
      venueName: "Gedung Graha Sari",
      address: "Jl. Cempaka Raya No. 45, Sukajadi, Bandung",
      mapsUrl: "https://maps.google.com/?q=Jl.+Cempaka+Raya+No.+45+Bandung",
      updatedAt: "2026-11-20T09:00:00+07:00",
    },
  ],
  guest:
    link === "personal"
      ? {
          kind: "personal",
          name: "Bapak Hendra Saputra & Keluarga",
          seatQuota: 2,
          rowNumber: 12,
        }
      : { kind: "general", seatQuota: 2 },
  rsvp: {
    deadline:
      state === "locked"
        ? "2026-11-01T23:59:00+07:00"
        : "2027-02-11T23:59:00+07:00",
    answers:
      state === "locked"
        ? [
            { acaraId: "akad", attending: false, headcount: 0 },
            { acaraId: "resepsi", attending: true, headcount: 2 },
          ]
        : [],
  },
  ucapan: { total: sampleUcapan.length, items: [...sampleUcapan] },
  amplop: {
    accounts: [
      {
        id: "bank",
        kind: "bank",
        provider: "Bank (contoh)",
        number: "1234 5678 90",
        holder: "Rina Kartika Sari",
      },
      {
        id: "dompet",
        kind: "ewallet",
        provider: "Dompet digital (contoh)",
        number: "0812 0000 0000",
        holder: "Dimas Prasetyo",
      },
    ],
  },
});
