import { useTranslations } from "next-intl";
export default function HeadBasicInformation(){
  const t = useTranslations("ProductForm");
    return(
        <div>
          <h2 className="text-lg font-semibold">
            {t("basicInformation")}
          </h2>
          <p className="text-sm text-muted-foreground">
            {t("enterTheBasicDetailsOfThe")}
          </p>
        </div>
    )
}