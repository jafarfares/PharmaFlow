import { useTranslations } from "next-intl";

export default function HeaderGovernorate() {
  const t = useTranslations("Governorates");

  return (
    <main>
      <h2 className="text-xl font-semibold">{t("Governorates")}</h2>
      <p className="text-sm text-muted-foreground">
        {t("Manage your governorates")}
      </p>
    </main>
  );
}
