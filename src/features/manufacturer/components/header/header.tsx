import { useTranslations } from "next-intl";

export default function HeaderManufacturer(){

    const t = useTranslations("Manufacturer");
    return(
        
        <main>
          <h2 className="text-xl font-semibold">{t("Manufacturer")}</h2>
          <p className="text-sm text-muted-foreground">
            {t("Manage your Manufacturer and catalog")}
          </p>
        </main>
    )
}