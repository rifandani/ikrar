import { describe, expect, test } from "vitest";
import { page } from "vitest/browser";

import { landingPage } from "./support/landing-page";
import { emilySession } from "./support/network";
import { currentPath, renderRoute } from "./support/render-route";

describe("home route", () => {
  test("a signed-in person sees the landing page with a sign-out button", async () => {
    await renderRoute("/", { session: emilySession });
    const { signInLink, signOutButton } = landingPage();

    await expect.element(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect.element(signOutButton).toBeVisible();
    await expect.element(signInLink).not.toBeInTheDocument();
  });

  test("a signed-out visitor sees the landing page with a sign-in link", async () => {
    await renderRoute("/");
    const { signInLink, signOutButton } = landingPage();

    await expect.element(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect.element(signInLink).toBeVisible();
    await expect.element(signOutButton).not.toBeInTheDocument();
    expect(currentPath()).toBe("/");
  });
});
