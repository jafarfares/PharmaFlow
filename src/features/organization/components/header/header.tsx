import { useTranslations } from "next-intl";

export default function HeaderEstablishments() {
  const t = useTranslations("Establishments");

  return (
    <main>
      <h2 className="text-xl font-semibold">{t("title")}</h2>
      <p className="text-sm text-muted-foreground">{t("description")}</p>
    </main>
  );
}
