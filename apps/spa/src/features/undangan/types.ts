import { failureMessage, toFailure } from "@workspace/core/http/failure";
import type { TranslateFailure } from "@workspace/core/http/failure";
import { HttpResponseError } from "@workspace/core/http/http-response-error";
import type {
  GiftConfirmationRequestSchema,
  RsvpRequestSchema,
  UcapanRequestSchema,
  UcapanSchema,
  UndanganViewSchema,
} from "@workspace/core/undangan/schemas";

export interface TemplateProps {
  readonly actions: UndanganActions;
  readonly notice?: string | undefined;
  readonly view: UndanganViewSchema;
}

export type ActionErrorKind = "blocked" | "failed";

export interface ActionError {
  readonly kind: ActionErrorKind;
  readonly message: string;
}

export type ActionResult<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: ActionError };

export interface UndanganActions {
  readonly submitRsvp: (
    request: RsvpRequestSchema
  ) => Promise<ActionResult<null>>;
  readonly postUcapan: (
    request: UcapanRequestSchema
  ) => Promise<ActionResult<UcapanSchema>>;
  readonly confirmGift: (
    request: GiftConfirmationRequestSchema
  ) => Promise<ActionResult<null>>;
}

export const settle = async <T>(
  pending: Promise<ActionResult<T>>,
  fallbackMessage: string
): Promise<ActionResult<T>> => {
  try {
    return await pending;
  } catch {
    return { ok: false, error: { kind: "failed", message: fallbackMessage } };
  }
};

const BLOCKED_STATUS = 422;

export const toActionError = (
  cause: unknown,
  blockedMessage: string,
  translate: TranslateFailure
): ActionError =>
  cause instanceof HttpResponseError && cause.status === BLOCKED_STATUS
    ? { kind: "blocked", message: blockedMessage }
    : { kind: "failed", message: failureMessage(toFailure(cause), translate) };
