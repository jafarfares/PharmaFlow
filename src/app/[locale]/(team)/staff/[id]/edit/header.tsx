import { useTranslations } from "next-intl";

export default function Header() {
  const t = useTranslations("Staff");

  return (
    <header>
      <h1 className="text-2xl font-semibold">{t("editTitle")}</h1>
      <p className="text-sm text-muted-foreground">
        {t("editDescription")}
      </p>
    </header>
  );
}
