import { useTranslations } from "next-intl";
export default function HeadCreatePage() {
  const t = useTranslations("ProductForm");
  return (
    <div>
      <h1 className="text-2xl font-bold">{t("createProduct")}</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {t("addANewPharmaceuticalProductTo")}
      </p>
    </div>
  );
}
