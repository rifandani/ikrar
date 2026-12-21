import { page } from "vitest/browser";

export const landingPage = () => ({
  signInLink: page.getByRole("link", { name: /^(?:sign in|masuk)$/iu }),
  signOutButton: page.getByRole("button", { name: /^(?:sign out|keluar)$/iu }),
});
