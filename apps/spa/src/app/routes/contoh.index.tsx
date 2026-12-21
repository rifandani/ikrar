import { createFileRoute } from "@tanstack/react-router";

import { TemplateGallery } from "@/features/undangan/gallery";

export const Route = createFileRoute("/contoh/")({
  component: TemplateGallery,
});
