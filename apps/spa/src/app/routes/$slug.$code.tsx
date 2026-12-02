import { createFileRoute } from "@tanstack/react-router";

import { UndanganScreen } from "@/features/undangan/undangan-screen";

const LinkPersonalRoute = () => {
  const { code, slug } = Route.useParams();

  return <UndanganScreen link={{ slug, code }} />;
};

export const Route = createFileRoute("/$slug/$code")({
  component: LinkPersonalRoute,
});
