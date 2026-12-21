import { useTranslation } from "@/providers/i18n/context";

import "@/features/undangan/undangan.css";

export const UndanganLoading = () => {
  const { t } = useTranslation();

  return (
    <div aria-busy="true" className="ud-loading" lang="id">
      <output className="ud-visually-hidden">{t("undangan.loading")}</output>
    </div>
  );
};
