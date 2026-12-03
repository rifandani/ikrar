import { describe, expect, test } from "vitest";
import { page } from "vitest/browser";

import { renderRoute } from "./support/render-route";

const NEW_TEMPLATES = [
  "karcis",
  "majalah",
  "wastra",
  "layar",
  "cetak-biru",
  "herbarium",
] as const;

const TEMPLATE_NAMES = [
  "Karcis",
  "Majalah",
  "Wastra",
  "Layar",
  "Cetak Biru",
  "Herbarium",
] as const;

const guestName = "Bapak Hendra Saputra & Keluarga";

describe("template gallery route", () => {
  test.each(["Buku Tamu", ...TEMPLATE_NAMES])(
    "a couple finds the sample of %s",
    async (name) => {
      await renderRoute("/contoh");

      await expect
        .element(
          page.getByRole("link", {
            name: new RegExp(`^(Buka contoh|Open the) ${name}( sample)?$`, "u"),
          })
        )
        .toBeVisible();
    }
  );
});

describe.each(NEW_TEMPLATES)("sample route of the %s Template", (template) => {
  test("a Tamu sees their name and their Acara, and saves an answer", async () => {
    await renderRoute(`/contoh/${template}`);

    await expect.element(page.getByText(guestName).first()).toBeVisible();
    await expect.element(page.getByText("Akad Nikah").first()).toBeVisible();

    const groups = page.getByRole("radiogroup").elements();

    expect(groups).toHaveLength(2);

    await page
      .getByRole("radio", { name: "Hadir", exact: true })
      .nth(0)
      .click({ force: true });
    await page
      .getByRole("radio", { name: "Tidak hadir" })
      .nth(1)
      .click({ force: true });
    await page.getByRole("button", { name: "Simpan jawaban" }).click();

    await expect
      .element(page.getByText(/Jawaban Anda tersimpan/u))
      .toBeVisible();
  });

  test("a Tamu cannot save an answer for only one Acara", async () => {
    await renderRoute(`/contoh/${template}`);

    await page
      .getByRole("radio", { name: "Hadir", exact: true })
      .nth(0)
      .click({ force: true });
    await page.getByRole("button", { name: "Simpan jawaban" }).click();

    await expect
      .element(
        page.getByText(/Pilih Hadir atau Tidak hadir untuk setiap acara/u)
      )
      .toBeVisible();
  });

  test("a Tamu sees the lock after the RSVP deadline", async () => {
    await renderRoute(`/contoh/${template}?state=locked`);

    await expect
      .element(page.getByText(/Batas jawaban sudah lewat/u))
      .toBeVisible();
    await expect
      .element(page.getByRole("button", { name: "Simpan jawaban" }))
      .not.toBeInTheDocument();
  });

  test("a guest on the Link Umum must write a name first", async () => {
    await renderRoute(`/contoh/${template}?link=umum`);

    await page
      .getByRole("radio", { name: "Hadir", exact: true })
      .nth(0)
      .click({ force: true });
    await page
      .getByRole("radio", { name: "Hadir", exact: true })
      .nth(1)
      .click({ force: true });
    await page.getByRole("button", { name: "Simpan jawaban" }).click();

    await expect
      .element(page.getByText("Tulis nama Anda dulu.").first())
      .toBeVisible();
  });
});
