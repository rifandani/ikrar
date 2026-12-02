import { defineConfig } from "@vite-pwa/assets-generator/config";

const fillWithGarnetBookcloth = {
  background: "#6b1f2a",
  fit: "contain",
} as const;

export default defineConfig({
  headLinkOptions: {
    preset: "2023",
  },
  images: ["public/favicon.svg"],
  preset: {
    apple: {
      sizes: [180],
      padding: 0,
      resizeOptions: fillWithGarnetBookcloth,
    },
    maskable: {
      sizes: [192, 384, 512, 1024],
      padding: 0,
      resizeOptions: fillWithGarnetBookcloth,
    },
    transparent: {
      favicons: [[48, "favicon.ico"]],
      sizes: [64, 192, 384, 512, 1024],
    },
  },
});
