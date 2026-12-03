import type { UndanganViewSchema } from "@workspace/core/undangan/schemas";

export type SectionKey =
  | "pageAnswer"
  | "pageMempelai"
  | "pageAcara"
  | "pageUcapan"
  | "pageAmplop";

export interface Section {
  readonly id: string;
  readonly key: SectionKey;
}

export const undanganSections = (
  view: UndanganViewSchema
): readonly Section[] => [
  { id: "jawaban", key: "pageAnswer" },
  { id: "mempelai", key: "pageMempelai" },
  ...(view.acara.length > 0
    ? [{ id: "acara", key: "pageAcara" } as const]
    : []),
  { id: "ucapan", key: "pageUcapan" },
  ...(view.amplop === undefined
    ? []
    : [{ id: "amplop", key: "pageAmplop" } as const]),
];
