import { createFileRoute } from "@tanstack/react-router";
import { clothSchema } from "@workspace/core/undangan/schemas";
import { Effect, Schema } from "effect";

import { BukuTamu } from "@/features/undangan/buku-tamu/buku-tamu";
import { makeSampleView } from "@/features/undangan/sample";
import {
  UNDANGAN_LOCALE,
  useUndanganHead,
} from "@/features/undangan/undangan-screen";
import { sampleActions } from "@/features/undangan/use-sample-undangan";
import { LocaleScope, useTranslation } from "@/providers/i18n/context";

const withDefault = <A, I>(schema: Schema.Codec<A, I>, fallback: A) =>
  Schema.optionalKey(
    schema.pipe(Schema.catchDecoding(() => Effect.succeedSome(fallback)))
  );

const sampleSearchSchema = Schema.Struct({
  link: withDefault(Schema.Literals(["personal", "umum"]), "personal"),
  state: withDefault(
    Schema.Literals(["open", "locked", "closed", "off"]),
    "open"
  ),
  cloth: withDefault(clothSchema, "garnet"),
  tier: withDefault(Schema.Literals(["free", "paid"]), "free"),
  photos: withDefault(Schema.Literals([0, 1]), 0),
});

const SampleBook = () => {
  const { t } = useTranslation();
  const search = Route.useSearch();

  const view = makeSampleView({
    cloth: search.cloth ?? "garnet",
    link: search.link ?? "personal",
    photos: search.photos === 1,
    state: search.state ?? "open",
    tier: search.tier ?? "free",
  });

  useUndanganHead("Contoh Buku Tamu · Ikrar");

  return (
    <BukuTamu
      key={`${view.guest.kind}-${view.status}-${view.rsvp.deadline}`}
      actions={sampleActions(view)}
      notice={t("undangan.sampleNotice")}
      view={view}
    />
  );
};

const SampleRoute = () => (
  <LocaleScope locale={UNDANGAN_LOCALE}>
    <SampleBook />
  </LocaleScope>
);

export const Route = createFileRoute("/contoh/buku-tamu")({
  validateSearch: Schema.toStandardSchemaV1(sampleSearchSchema),
  component: SampleRoute,
});
