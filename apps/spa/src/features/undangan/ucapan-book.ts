import type { UcapanSchema } from "@workspace/core/undangan/schemas";

export const UCAPAN_PAGE_SIZE = 8;

export const mergeUcapan = ({
  items,
  total,
  written,
}: {
  items: readonly UcapanSchema[];
  total: number;
  written: readonly UcapanSchema[];
}) => {
  const fresh = written.filter(
    (entry) => !items.some((item) => item.id === entry.id)
  );

  return {
    entries: [...fresh, ...items],
    freshIds: new Set(fresh.map((entry) => entry.id)),
    total: total + fresh.length,
  };
};
