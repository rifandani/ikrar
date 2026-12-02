import { createFileRoute } from "@tanstack/react-router";
import { failureMessage, toFailure } from "@workspace/core/http/failure";
import { Schema } from "effect";

import {
  loginSearchSchema,
  sessionGate,
} from "@/app/providers/router/session-gate";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/ui/link";
import { Note } from "@/components/ui/note";
import { LoginTextField } from "@/features/auth/components/login-text-field";
import { useLoginForm } from "@/features/auth/hooks/use-login-form";
import weave from "@/features/landing/assets/bookcloth-weave.webp";
import { useSeo } from "@/hooks/use-seo";
import { useTranslation } from "@/providers/i18n/context";

const LoginForm = () => {
  const { t } = useTranslation();
  const { form, loginMutation } = useLoginForm();

  return (
    <form
      className="flex flex-col pt-3 md:pt-8"
      onSubmit={(ev) => {
        ev.preventDefault();
        void form.handleSubmit();
      }}
    >
      <form.Field name="username">
        {(field) => (
          <LoginTextField
            className="group/username pt-4"
            field={field}
            id="username"
            label={t("username")}
            placeholder={t("usernamePlaceholder")}
          />
        )}
      </form.Field>

      <form.Field name="password">
        {(field) => (
          <LoginTextField
            className="group/password pt-4"
            field={field}
            id="password"
            label={t("password")}
            placeholder={t("passwordPlaceholder")}
            type="password"
          />
        )}
      </form.Field>

      {loginMutation.error && (
        <Note
          data-testid="mutation-error"
          aria-label="Mutation error alert"
          intent="danger"
          className="mt-4"
        >
          {failureMessage(toFailure(loginMutation.error), t)}
        </Note>
      )}

      <form.Subscribe
        selector={(state) => [state.canSubmit, state.isSubmitting] as const}
      >
        {([canSubmit, isSubmitting]) => (
          <Button
            type="submit"
            className="mt-8"
            isDisabled={!canSubmit || isSubmitting}
          >
            {t(isSubmitting ? "loginLoading" : "login")} (emilyspass)
          </Button>
        )}
      </form.Subscribe>
    </form>
  );
};

const LoginRoute = () => {
  useSeo({
    description:
      "Sign in to your account to access personalized features, manage your profile, and enjoy a seamless experience across our platform.",
    title: "Login",
  });
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen w-full">
      <section className="flex min-h-screen w-full flex-col justify-center px-10 md:w-1/2 xl:px-20">
        <h1 className="font-display text-center text-5xl/16 font-medium tracking-[-0.01em] text-balance">
          {t("welcome")}
        </h1>

        <LoginForm />

        <p className="py-12 text-center">
          {t("noAccount")}{" "}
          <Link
            aria-label={t("registerHere")}
            className="hover:underline"
            href="/"
          >
            {t("registerHere")}
          </Link>
        </p>
      </section>

      <section
        className="bg-sidebar hidden w-1/2 bg-size-[240px_240px] md:block"
        style={{ backgroundImage: `url(${weave})` }}
      >
        <span className="relative h-screen w-full md:flex md:items-center md:justify-center">
          <svg
            viewBox="0 0 512 512"
            className="size-60"
            aria-label="Ikrar logo"
          >
            <use href="#icon-ikrar" width="100%" height="100%" />
          </svg>
        </span>
      </section>
    </div>
  );
};

export const Route = createFileRoute("/login")({
  validateSearch: Schema.toStandardSchemaV1(loginSearchSchema),
  beforeLoad: sessionGate.requireNoSession,
  component: LoginRoute,
});
