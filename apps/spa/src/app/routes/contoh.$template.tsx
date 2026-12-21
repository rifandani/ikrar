import { createFileRoute, notFound } from "@tanstack/react-router";
import { Effect, Schema } from "effect";

import { makeSampleView } from "@/features/undangan/sample";
import { TemplateView } from "@/features/undangan/template-view";
import { isTemplateId } from "@/features/undangan/templates";
import type { TemplateId } from "@/features/undangan/templates";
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
  palet: Schema.optionalKey(Schema.String),
  tier: withDefault(Schema.Literals(["free", "paid"]), "free"),
  photos: withDefault(Schema.Literals([0, 1]), 0),
});

const SampleUndangan = ({ template }: { template: TemplateId }) => {
  const { t } = useTranslation();
  const search = Route.useSearch();

  const view = makeSampleView({
    link: search.link ?? "personal",
    palet: search.palet ?? "",
    photos: search.photos === 1,
    state: search.state ?? "open",
    template,
    tier: search.tier ?? "free",
  });

  useUndanganHead(
    `${t(`undangan.template.${template}.name`)} · Contoh · Ikrar`
  );

  return (
    <TemplateView
      key={`${template}-${view.guest.kind}-${view.status}-${view.rsvp.deadline}`}
      actions={sampleActions(view)}
      notice={t("undangan.sampleNotice")}
      view={view}
    />
  );
};

const SampleRoute = () => {
  const { template } = Route.useLoaderData();

  return (
    <LocaleScope locale={UNDANGAN_LOCALE}>
      <SampleUndangan template={template} />
    </LocaleScope>
  );
};

export const Route = createFileRoute("/contoh/$template")({
  validateSearch: Schema.toStandardSchemaV1(sampleSearchSchema),
  loader: ({ params }) => {
    if (!isTemplateId(params.template)) {
      throw notFound();
    }

    return { template: params.template } satisfies { template: TemplateId };
  },
  component: SampleRoute,
});
