import type { UndanganViewSchema } from "@workspace/core/undangan/schemas";

export const TEMPLATES = {
  "buku-tamu": {
    palets: ["garnet", "jade", "indigo", "plum"],
    tier: "free",
  },
  karcis: {
    palets: ["kereta", "senja", "arang"],
    tier: "free",
  },
  majalah: {
    palets: ["fuchsia", "kobalt", "limau"],
    tier: "premium",
  },
  wastra: {
    palets: ["indigo", "soga", "kunyit"],
    tier: "premium",
  },
  layar: {
    palets: ["beludru", "seluloid", "malam"],
    tier: "free",
  },
  "cetak-biru": {
    palets: ["prusia", "kalkir", "diazo"],
    tier: "premium",
  },
  herbarium: {
    palets: ["pakis", "mawar", "melati"],
    tier: "premium",
  },
} as const;

export type TemplateId = keyof typeof TEMPLATES;

export type PaletOf<T extends TemplateId> =
  (typeof TEMPLATES)[T]["palets"][number];

const DEFAULT_TEMPLATE: TemplateId = "buku-tamu";

export const TEMPLATE_IDS = [
  "buku-tamu",
  "karcis",
  "majalah",
  "wastra",
  "layar",
  "cetak-biru",
  "herbarium",
] as const satisfies readonly TemplateId[];

export const isTemplateId = (value: string): value is TemplateId =>
  Object.hasOwn(TEMPLATES, value);

export const resolveTemplate = (value: string | undefined): TemplateId =>
  value !== undefined && isTemplateId(value) ? value : DEFAULT_TEMPLATE;

export const resolvePalet = <T extends TemplateId>(
  template: T,
  value: string | undefined
): PaletOf<T> => {
  const palets: readonly [PaletOf<T>, ...PaletOf<T>[]] =
    TEMPLATES[template].palets;

  return palets.find((palet) => palet === value) ?? palets[0];
};

export const viewTemplate = (view: UndanganViewSchema): TemplateId =>
  resolveTemplate(view.template);

export const viewPalet = <T extends TemplateId>(
  template: T,
  view: UndanganViewSchema
): PaletOf<T> => resolvePalet(template, view.palet);
