import { useTranslations } from "next-intl";

export default function HeaderCategories(){

    const t = useTranslations("Categories");
    return(
        
        <main>
          <h2 className="text-xl font-semibold">{t("Categories")}</h2>
          <p className="text-sm text-muted-foreground">
            {t("Manage your Categories and catalog")}
          </p>
        </main>
    )
}