import { fc, test } from "@fast-check/vitest";
import type { UndanganViewSchema } from "@workspace/core/undangan/schemas";
import { describe, expect, it } from "vitest";

import {
  checkRsvp,
  initialLines,
  isLineSaved,
} from "@/features/undangan/rsvp-form";

const beforeDeadline = new Date("2027-02-01T09:00:00+07:00");
const afterDeadline = new Date("2027-02-12T09:00:00+07:00");

describe("initialLines", () => {
  it("should start each Acara with no answer and the whole seat quota", () => {
    const view = personalView();

    const lines = initialLines(view);

    expect(lines).toEqual({
      akad: { choice: null, headcount: 2 },
      resepsi: { choice: null, headcount: 2 },
    });
  });

  it("should show the saved answers of the Tamu", () => {
    const view = {
      ...personalView(),
      rsvp: {
        deadline: DEADLINE,
        answers: [
          { acaraId: "akad", attending: false, headcount: 0 },
          { acaraId: "resepsi", attending: true, headcount: 1 },
        ],
      },
    };

    const lines = initialLines(view);

    expect(lines).toEqual({
      akad: { choice: "no", headcount: 2 },
      resepsi: { choice: "yes", headcount: 1 },
    });
  });
});

describe("checkRsvp", () => {
  it("should be ready when the Tamu answers each Acara", () => {
    const view = personalView();

    const check = checkRsvp({
      guestName: "",
      lines: {
        akad: { choice: "yes", headcount: 2 },
        resepsi: { choice: "no", headcount: 2 },
      },
      now: beforeDeadline,
      view,
    });

    expect(check).toEqual({
      kind: "ready",
      request: {
        answers: [
          { acaraId: "akad", attending: true, headcount: 2 },
          { acaraId: "resepsi", attending: false, headcount: 0 },
        ],
      },
    });
  });

  it("should send the typed name on the Link Umum", () => {
    const view = generalView();

    const check = checkRsvp({
      guestName: "  Sekar  ",
      lines: answerAll("no"),
      now: beforeDeadline,
      view,
    });

    expect(check).toMatchObject({
      kind: "ready",
      request: { guestName: "Sekar" },
    });
  });

  it("should ask for a name on the Link Umum", () => {
    const view = generalView();

    const check = checkRsvp({
      guestName: "   ",
      lines: answerAll("yes"),
      now: beforeDeadline,
      view,
    });

    expect(check).toEqual({ kind: "nameRequired" });
  });

  it("should ask for an answer for each Acara", () => {
    const view = personalView();

    const check = checkRsvp({
      guestName: "",
      lines: { akad: { choice: "yes", headcount: 1 } },
      now: beforeDeadline,
      view,
    });

    expect(check).toEqual({ kind: "incomplete" });
  });

  it("should lock the answer after the deadline", () => {
    const view = personalView();

    const check = checkRsvp({
      guestName: "",
      lines: answerAll("yes"),
      now: afterDeadline,
      view,
    });

    expect(check).toEqual({ kind: "locked" });
  });

  test.prop([fc.integer()])(
    "should never send a headcount above the seat quota",
    (headcount) => {
      const view = personalView();

      const check = checkRsvp({
        guestName: "",
        lines: {
          akad: { choice: "yes", headcount },
          resepsi: { choice: "yes", headcount },
        },
        now: beforeDeadline,
        view,
      });

      const counts =
        check.kind === "ready"
          ? check.request.answers.map((answer) => answer.headcount)
          : [];

      expect(counts).toHaveLength(2);
      expect(Math.max(...counts)).toBeLessThanOrEqual(view.guest.seatQuota);
    }
  );
});

describe("isLineSaved", () => {
  it("should mark an Acara as saved when the line did not change after the save", () => {
    const saved = { akad: { choice: "yes" as const, headcount: 2 } };

    const result = isLineSaved(saved, { ...saved }, "akad");

    expect(result).toBe(true);
  });

  it("should not mark an Acara as saved before the first save", () => {
    const result = isLineSaved(null, answerAll("yes"), "akad");

    expect(result).toBe(false);
  });

  it("should unmark an Acara when the Tamu changes the headcount", () => {
    const saved = { akad: { choice: "yes" as const, headcount: 2 } };

    const result = isLineSaved(
      saved,
      { akad: { choice: "yes", headcount: 1 } },
      "akad"
    );

    expect(result).toBe(false);
  });

  it("should ignore the headcount of an Acara that the Tamu does not attend", () => {
    const saved = { akad: { choice: "no" as const, headcount: 2 } };

    const result = isLineSaved(
      saved,
      { akad: { choice: "no", headcount: 1 } },
      "akad"
    );

    expect(result).toBe(true);
  });

  test.prop([fc.integer(), fc.integer()])(
    "should never mark an Acara without an answer as saved",
    (before, after) => {
      const result = isLineSaved(
        { akad: { choice: null, headcount: before } },
        { akad: { choice: null, headcount: after } },
        "akad"
      );

      expect(result).toBe(false);
    }
  );
});

const DEADLINE = "2027-02-11T23:59:00+07:00";

const answerAll = (choice: "yes" | "no") => ({
  akad: { choice, headcount: 1 },
  resepsi: { choice, headcount: 1 },
});

const acara = (id: string, startsAt: string) => ({
  id,
  name: id,
  startsAt,
  timeZone: "WIB" as const,
  venueName: "Gedung Graha Sari",
  address: "Jl. Cempaka Raya No. 45, Bandung",
});

const personalView = (): UndanganViewSchema => ({
  slug: "rina-dimas",
  status: "open",
  tier: "free",
  mempelai: [
    {
      role: "wanita",
      fullName: "Rina Kartika Sari",
      nickname: "Rina",
      father: "Bapak Agus Santoso",
      mother: "Ibu Lestari",
    },
    {
      role: "pria",
      fullName: "Dimas Prasetyo",
      nickname: "Dimas",
      father: "Bapak Bambang Hartono",
      mother: "Ibu Sri Wahyuni",
    },
  ],
  acara: [
    acara("akad", "2027-02-14T08:00:00+07:00"),
    acara("resepsi", "2027-02-14T11:00:00+07:00"),
  ],
  guest: {
    kind: "personal",
    name: "Bapak Hendra Saputra & Keluarga",
    seatQuota: 2,
    rowNumber: 12,
  },
  rsvp: { deadline: DEADLINE, answers: [] },
  ucapan: { total: 0, items: [] },
});

const generalView = (): UndanganViewSchema => ({
  ...personalView(),
  guest: { kind: "general", seatQuota: 2 },
});
