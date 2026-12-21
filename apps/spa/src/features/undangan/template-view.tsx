import { lazy, Suspense } from "react";
import type { ComponentType, LazyExoticComponent } from "react";

import { viewTemplate } from "@/features/undangan/templates";
import type { TemplateId } from "@/features/undangan/templates";
import type { TemplateProps } from "@/features/undangan/types";
import { UndanganLoading } from "@/features/undangan/undangan-loading";

const TEMPLATE_COMPONENTS = {
  "buku-tamu": lazy(async () => {
    const module = await import("@/features/undangan/buku-tamu/buku-tamu");

    return { default: module.BukuTamu };
  }),
  karcis: lazy(async () => {
    const module = await import("@/features/undangan/karcis/karcis");

    return { default: module.Karcis };
  }),
  majalah: lazy(async () => {
    const module = await import("@/features/undangan/majalah/majalah");

    return { default: module.Majalah };
  }),
  wastra: lazy(async () => {
    const module = await import("@/features/undangan/wastra/wastra");

    return { default: module.Wastra };
  }),
  layar: lazy(async () => {
    const module = await import("@/features/undangan/layar/layar");

    return { default: module.Layar };
  }),
  "cetak-biru": lazy(async () => {
    const module = await import("@/features/undangan/cetak-biru/cetak-biru");

    return { default: module.CetakBiru };
  }),
  herbarium: lazy(async () => {
    const module = await import("@/features/undangan/herbarium/herbarium");

    return { default: module.Herbarium };
  }),
} as const satisfies Record<
  TemplateId,
  LazyExoticComponent<ComponentType<TemplateProps>>
>;

export const TemplateView = (props: TemplateProps) => {
  const Template = TEMPLATE_COMPONENTS[viewTemplate(props.view)];

  return (
    <Suspense fallback={<UndanganLoading />}>
      <Template {...props} />
    </Suspense>
  );
};
