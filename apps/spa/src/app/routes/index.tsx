import { createFileRoute } from "@tanstack/react-router";

import { LandingPage } from "@/features/landing/landing-page";
import type { LandingSampleProps } from "@/features/landing/landing-page";
import { LandingSample } from "@/features/undangan/landing-sample";

const renderSample = (props: LandingSampleProps) => (
  <LandingSample {...props} />
);

const LandingRoute = () => <LandingPage sample={renderSample} />;

export const Route = createFileRoute("/")({
  component: LandingRoute,
});
