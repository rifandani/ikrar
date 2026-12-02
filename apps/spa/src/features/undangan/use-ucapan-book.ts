import type {
  UcapanSchema,
  UndanganViewSchema,
} from "@workspace/core/undangan/schemas";
import { useState } from "react";
import type { SubmitEvent } from "react";

import { settle } from "@/features/undangan/types";
import type { UndanganActions } from "@/features/undangan/types";
import { mergeUcapan, UCAPAN_PAGE_SIZE } from "@/features/undangan/ucapan-book";
import { useTranslation } from "@/providers/i18n/context";

export const useUcapanBook = ({
  actions,
  view,
}: {
  actions: UndanganActions;
  view: UndanganViewSchema;
}) => {
  const { t } = useTranslation();

  const [name, setName] = useState(
    view.guest.kind === "personal" ? view.guest.name : ""
  );

  const [isEditingName, setIsEditingName] = useState(
    view.guest.kind !== "personal"
  );

  const [message, setMessage] = useState("");
  const [written, setWritten] = useState<readonly UcapanSchema[]>([]);
  const [shown, setShown] = useState(UCAPAN_PAGE_SIZE);
  const [isSending, setIsSending] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  const { entries, freshIds, total } = mergeUcapan({
    items: view.ucapan.items,
    total: view.ucapan.total,
    written,
  });

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (name.trim() === "") {
      setProblem(t("undangan.nameRequired"));

      return;
    }

    if (message.trim() === "") {
      setProblem(t("undangan.ucapanMessageRequired"));

      return;
    }

    setIsSending(true);

    const result = await settle(
      actions.postUcapan({ name: name.trim(), message: message.trim() }),
      t("errorGeneric")
    );

    setIsSending(false);

    if (result.ok) {
      setWritten((current) => [result.value, ...current]);
      setMessage("");
      setProblem(null);
    } else {
      setProblem(result.error.message);
    }
  };

  return {
    handleEditName: () => {
      setIsEditingName(true);
    },
    freshIds,
    hasMore: entries.length > shown,
    isEditingName,
    isSending,
    message,
    name,
    problem,
    handleMessageChange: setMessage,
    handleNameChange: setName,
    handleShowMore: () => {
      setShown((current) => current + UCAPAN_PAGE_SIZE);
    },
    handleSubmit: submit,
    total,
    visible: entries.slice(0, shown),
  };
};
