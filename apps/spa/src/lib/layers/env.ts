import { allEnvVars, makeEnvVar } from "@workspace/core/config/env-var";
import { urlStringSchema } from "@workspace/core/http/schemas";
import { ConfigProvider, Effect } from "effect";
import type { Config } from "effect";

const portlessUrlEnv = import.meta.env.PORTLESS_URL;
const portlessUrl = portlessUrlEnv === "" ? undefined : portlessUrlEnv;

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

const resolvedApiBaseUrl =
  portlessUrl !== undefined && apiBaseUrl?.includes("ikrar.localhost") === true
    ? `${portlessUrl}/api`
    : apiBaseUrl;

const envValues = {
  VITE_API_BASE_URL: resolvedApiBaseUrl,
  VITE_APP_URL: portlessUrl ?? import.meta.env.VITE_APP_URL,
};

export const envConfigProvider = ConfigProvider.fromUnknown(envValues);

const envVar = makeEnvVar({
  values: envValues,
  fix: (name) =>
    `set ${name} in apps/spa/.env.local (apps/spa/.env.example lists each variable)`,
});

export const EnvConfig = {
  apiBaseUrl: envVar(urlStringSchema, "VITE_API_BASE_URL"),
  appUrl: envVar(urlStringSchema, "VITE_APP_URL"),
} as const;

const readEnv = <A>(config: Config.Config<A>): A =>
  Effect.runSync(config.parse(envConfigProvider));

export const env = readEnv(allEnvVars(EnvConfig));
