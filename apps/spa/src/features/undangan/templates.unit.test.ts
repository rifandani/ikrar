import { fc, test } from "@fast-check/vitest";
import { describe, expect, it } from "vitest";

import {
  resolvePalet,
  resolveTemplate,
  TEMPLATE_IDS,
  TEMPLATES,
} from "@/features/undangan/templates";

describe("resolveTemplate", () => {
  it("should keep a known Template", () => {
    const template = resolveTemplate("buku-tamu");

    expect(template).toBe("buku-tamu");
  });

  it("should render Buku Tamu when the Undangan has no Template", () => {
    const template = resolveTemplate(undefined);

    expect(template).toBe("buku-tamu");
  });

  it("should render Buku Tamu for a Template that this app does not know", () => {
    const template = resolveTemplate("template-dari-masa-depan");

    expect(template).toBe("buku-tamu");
  });

  it("should not take a property of Object.prototype as a Template", () => {
    const template = resolveTemplate("toString");

    expect(template).toBe("buku-tamu");
  });

  test.prop([fc.string()])(
    "should always resolve to a Template in the registry",
    (value) => {
      const template = resolveTemplate(value);

      expect(TEMPLATE_IDS).toContain(template);
    }
  );
});

describe("resolvePalet", () => {
  it("should keep a Palet of the Template", () => {
    const palet = resolvePalet("buku-tamu", "jade");

    expect(palet).toBe("jade");
  });

  it("should use the first Palet when the Undangan has no Palet", () => {
    const palet = resolvePalet("buku-tamu", undefined);

    expect(palet).toBe("garnet");
  });

  test.prop([fc.constantFrom(...TEMPLATE_IDS), fc.string()])(
    "should always resolve to a Palet of the same Template",
    (template, value) => {
      const palet = resolvePalet(template, value);

      expect(TEMPLATES[template].palets).toContain(palet);
    }
  );

  test.prop([
    fc
      .constantFrom(...TEMPLATE_IDS)
      .chain((template) =>
        fc.tuple(
          fc.constant(template),
          fc.constantFrom(...TEMPLATES[template].palets)
        )
      ),
  ])(
    "should never change a Palet that the Template has",
    ([template, value]) => {
      const palet = resolvePalet(template, value);

      expect(palet).toBe(value);
    }
  );
});
