import { useState } from "react";

import { useClipboard } from "@/hooks/use-clipboard";

export const useCopyAccount = () => {
  const { copied, copy } = useClipboard();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  return {
    copy: (id: string, number: string) => {
      setCopiedId(id);
      void copy(number.replaceAll(" ", ""));
    },
    isCopied: (id: string) => copied && copiedId === id,
  };
};
