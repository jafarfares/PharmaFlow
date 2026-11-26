import { useTranslations } from "next-intl";
export default function HeadPharmaceuticalDetails(){
  const t = useTranslations("ProductForm");
    return(
        <div>
          <h2 className="text-lg font-semibold">
            {t("pharmaceuticalDetails")}
          </h2>
          <p className="text-sm text-muted-foreground">
            {t("specifyTheCompositionAndDosage")}
          </p>
        </div>
    )
}