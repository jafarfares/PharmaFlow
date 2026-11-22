import { useTranslations } from "next-intl";

export default function HeaderProduct(){

    const t = useTranslations("Products");
    return(
        
        <main>
          <h2 className="text-xl font-semibold">{t("Products")}</h2>
          <p className="text-sm text-muted-foreground">
            {t("Manage your products and catalog")}
          </p>
        </main>
    )
}