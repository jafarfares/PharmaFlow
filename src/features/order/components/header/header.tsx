import { useTranslations } from "next-intl";

export default function HeaderOrders() {
  const t = useTranslations("Orders");

  return (
    <main>
      <h2 className="text-xl font-semibold">{t("title")}</h2>
      <p className="text-sm text-muted-foreground">{t("description")}</p>
    </main>
  );
}
