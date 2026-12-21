import { fc, test } from "@fast-check/vitest";
import { describe, expect, it } from "vitest";

import { mergeUcapan } from "@/features/undangan/ucapan-book";

describe("mergeUcapan", () => {
  it("should put the Ucapan written in this visit first", () => {
    const merged = mergeUcapan({
      items: [sekar],
      total: 1,
      written: [wulan],
    });

    expect(merged.entries.map((entry) => entry.id)).toEqual(["u2", "u1"]);
  });

  it("should count the Ucapan written in this visit", () => {
    const merged = mergeUcapan({ items: [sekar], total: 14, written: [wulan] });

    expect(merged.total).toBe(15);
  });

  it("should show an Ucapan once when the server already returns it", () => {
    const merged = mergeUcapan({
      items: [wulan, sekar],
      total: 2,
      written: [wulan],
    });

    expect(merged).toMatchObject({ total: 2, freshIds: new Set() });
    expect(merged.entries).toHaveLength(2);
  });

  test.prop([fc.uniqueArray(fc.string(), { minLength: 1 }), fc.nat()])(
    "should never show the same Ucapan twice",
    (ids, written) => {
      const items = ids.map((id) => ucapan(id));
      const writtenItems = items.slice(0, written % (items.length + 1));

      const merged = mergeUcapan({
        items,
        total: items.length,
        written: writtenItems,
      });

      expect(new Set(merged.entries.map((entry) => entry.id)).size).toBe(
        merged.entries.length
      );
    }
  );
});

const ucapan = (id: string) => ({
  id,
  name: "Tamu",
  message: "Selamat menempuh hidup baru.",
  createdAt: "2026-11-30T19:12:00+07:00",
});

const sekar = {
  id: "u1",
  name: "Sekar",
  message: "Aku bangga sekali padamu, Rina.",
  createdAt: "2026-11-24T10:15:00+07:00",
};

const wulan = {
  id: "u2",
  name: "Tante Wulan",
  message: "Selamat menempuh hidup baru, Rina dan Dimas.",
  createdAt: "2026-11-30T19:12:00+07:00",
};
