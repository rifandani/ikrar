import { createFileRoute } from "@tanstack/react-router";

import { UndanganScreen } from "@/features/undangan/undangan-screen";

const LinkUmumRoute = () => {
  const { slug } = Route.useParams();

  return <UndanganScreen link={{ slug }} />;
};

export const Route = createFileRoute("/$slug/")({
  component: LinkUmumRoute,
});
