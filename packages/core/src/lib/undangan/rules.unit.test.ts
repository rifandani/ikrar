import { fc, test } from "@fast-check/vitest";
import {
  clampHeadcount,
  isRsvpComplete,
  isRsvpOpen,
  toRsvpAnswer,
} from "@workspace/core/undangan/rules";
import { describe, expect, it } from "vitest";

describe("isRsvpOpen", () => {
  it("should be open before the deadline", () => {
    const deadline = "2027-02-11T23:59:00+07:00";
    const now = new Date("2027-02-10T09:00:00+07:00");

    const open = isRsvpOpen(deadline, now);

    expect(open).toBe(true);
  });

  it("should be closed at the deadline itself", () => {
    const deadline = "2027-02-11T23:59:00+07:00";

    const open = isRsvpOpen(deadline, new Date(deadline));

    expect(open).toBe(false);
  });

  test.prop([fc.date({ noInvalidDate: true }), fc.integer({ min: 1 })])(
    "should always be closed at any time after the deadline",
    (deadline, msAfter) => {
      const now = new Date(deadline.getTime() + msAfter);

      const open = isRsvpOpen(deadline.toISOString(), now);

      expect(open).toBe(false);
    }
  );
});

describe("clampHeadcount", () => {
  it("should keep a headcount that fits the seat quota", () => {
    const headcount = clampHeadcount(2, 3);

    expect(headcount).toBe(2);
  });

  it("should cut a headcount down to the seat quota", () => {
    const headcount = clampHeadcount(5, 2);

    expect(headcount).toBe(2);
  });

  it("should count at least one seat for a guest who attends", () => {
    const headcount = clampHeadcount(0, 4);

    expect(headcount).toBe(1);
  });

  it("should count one seat when the headcount is not a number", () => {
    const headcount = clampHeadcount(Number.NaN, 4);

    expect(headcount).toBe(1);
  });

  test.prop([fc.double(), fc.integer({ min: 1 })])(
    "should never give a headcount outside one to the seat quota",
    (value, seatQuota) => {
      const headcount = clampHeadcount(value, seatQuota);

      expect(Number.isInteger(headcount)).toBe(true);
      expect(headcount).toBeGreaterThanOrEqual(1);
      expect(headcount).toBeLessThanOrEqual(seatQuota);
    }
  );
});

describe("toRsvpAnswer", () => {
  it("should keep the headcount of a guest who attends", () => {
    const answer = toRsvpAnswer({
      acaraId: "resepsi",
      attending: true,
      headcount: 2,
      seatQuota: 2,
    });

    expect(answer).toEqual({
      acaraId: "resepsi",
      attending: true,
      headcount: 2,
    });
  });

  test.prop([fc.string(), fc.integer(), fc.integer({ min: 1 })])(
    "should always count zero seats for a guest who does not attend",
    (acaraId, headcount, seatQuota) => {
      const answer = toRsvpAnswer({
        acaraId,
        attending: false,
        headcount,
        seatQuota,
      });

      expect(answer.headcount).toBe(0);
    }
  );
});

describe("isRsvpComplete", () => {
  it("should be complete when each Acara has an answer", () => {
    const answers = [
      { acaraId: "akad", attending: true, headcount: 2 },
      { acaraId: "resepsi", attending: false, headcount: 0 },
    ];

    const complete = isRsvpComplete(answers, ["akad", "resepsi"]);

    expect(complete).toBe(true);
  });

  it("should not be complete when one Acara has no answer", () => {
    const answers = [{ acaraId: "akad", attending: true, headcount: 2 }];

    const complete = isRsvpComplete(answers, ["akad", "resepsi"]);

    expect(complete).toBe(false);
  });

  it("should not be complete when the link shows no Acara", () => {
    const complete = isRsvpComplete([], []);

    expect(complete).toBe(false);
  });
});
