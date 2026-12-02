import { HttpResponseError } from "@workspace/core/http/http-response-error";
import { describe, expect, it } from "vitest";

import { toActionError } from "@/features/undangan/types";

const blockedMessage = "Ucapan ini tidak dapat ditampilkan.";

const translate = (key: string) => `t:${key}`;

describe("toActionError", () => {
  it("should mark a 422 as blocked with the blocked message", () => {
    const cause = responseError(422, null);

    const error = toActionError(cause, blockedMessage, translate);

    expect(error).toEqual({ kind: "blocked", message: blockedMessage });
  });

  it("should show the server message of any other rejected request", () => {
    const cause = responseError(409, { message: "RSVP sudah ditutup" });

    const error = toActionError(cause, blockedMessage, translate);

    expect(error).toEqual({ kind: "failed", message: "RSVP sudah ditutup" });
  });

  it("should fall back to the generic message on an unknown defect", () => {
    const error = toActionError(new Error("boom"), blockedMessage, translate);

    expect(error).toEqual({ kind: "failed", message: "t:errorGeneric" });
  });

  it("should not mark a 404 as blocked", () => {
    const cause = responseError(404, null);

    const error = toActionError(cause, blockedMessage, translate);

    expect(error.kind).toBe("failed");
  });
});

const responseError = (status: number, data: { message: string } | null) =>
  new HttpResponseError({
    status,
    data,
    method: "POST",
    url: "https://api.test/undangan/rina-dimas/ucapan",
    message: `HTTP ${status}`,
  });
