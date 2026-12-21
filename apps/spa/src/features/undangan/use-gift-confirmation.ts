import type { UndanganViewSchema } from "@workspace/core/undangan/schemas";
import { useState } from "react";
import type { SubmitEvent } from "react";

import { settle } from "@/features/undangan/types";
import type { UndanganActions } from "@/features/undangan/types";
import { useTranslation } from "@/providers/i18n/context";

type GiftPhase = "closed" | "open" | "sending" | "sent";

export const useGiftConfirmation = ({
  actions,
  view,
}: {
  actions: UndanganActions;
  view: UndanganViewSchema;
}) => {
  const { t } = useTranslation();
  const [phase, setPhase] = useState<GiftPhase>("closed");

  const [name, setName] = useState(
    view.guest.kind === "personal" ? view.guest.name : ""
  );

  const [note, setNote] = useState("");
  const [problem, setProblem] = useState<string | null>(null);

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (name.trim() === "") {
      setProblem(t("undangan.nameRequired"));

      return;
    }

    setPhase("sending");

    const result = await settle(
      actions.confirmGift(
        note.trim() === ""
          ? { name: name.trim() }
          : { name: name.trim(), note: note.trim() }
      ),
      t("errorGeneric")
    );

    setPhase(result.ok ? "sent" : "open");
    setProblem(result.ok ? null : result.error.message);
  };

  return {
    name,
    note,
    phase,
    problem,
    handleNameChange: setName,
    handleNoteChange: setNote,
    handleSubmit: submit,
    handleToggle: () => {
      setPhase((current) => (current === "closed" ? "open" : "closed"));
    },
  };
};
