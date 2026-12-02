import type { RsvpAnswerSchema } from "@workspace/core/undangan/schemas";

export interface LedgerRow {
  readonly rowNumber: number;
  readonly name: string;
  readonly acara: readonly { readonly id: string; readonly name: string }[];
  readonly seats: number;
  readonly code: string;
  readonly answers: readonly RsvpAnswerSchema[];
}

const akad = { id: "akad", name: "Akad" } as const;
const resepsi = { id: "resepsi", name: "Resepsi" } as const;

export const LIVE_ROW = 12;

export const sampleLedger: readonly LedgerRow[] = [
  {
    rowNumber: 11,
    name: "Ibu Sari Wulandari",
    acara: [akad, resepsi],
    seats: 2,
    code: "k7Qp2",
    answers: [
      { acaraId: "akad", attending: true, headcount: 2 },
      { acaraId: "resepsi", attending: true, headcount: 2 },
    ],
  },
  {
    rowNumber: LIVE_ROW,
    name: "Bapak Hendra Saputra & Keluarga",
    acara: [akad, resepsi],
    seats: 2,
    code: "m3Xr9",
    answers: [],
  },
  {
    rowNumber: 13,
    name: "Fajar & Nadia",
    acara: [resepsi],
    seats: 2,
    code: "t8Lw4",
    answers: [{ acaraId: "resepsi", attending: true, headcount: 2 }],
  },
  {
    rowNumber: 14,
    name: "Om Yusuf Rahman",
    acara: [akad],
    seats: 1,
    code: "b2Hn6",
    answers: [{ acaraId: "akad", attending: false, headcount: 0 }],
  },
  {
    rowNumber: 15,
    name: "Keluarga Pak Darmawan",
    acara: [resepsi],
    seats: 4,
    code: "q9Fd1",
    answers: [],
  },
];
