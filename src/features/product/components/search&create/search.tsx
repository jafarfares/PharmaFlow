import { Input } from "@/components/ui/input";
import { Button } from "@base-ui/react";
import { Plus, SearchIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";

export default function Search(){

  const t=useTranslations("Products");
  const router = useRouter();
  const locale = useLocale();
  
    return(
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-sm">
        <SearchIcon className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          placeholder={t("Search Product")}
          
          className="pl-9"
        />
      </div>
       <div className="flex flex-wrap items-center gap-2">
        <Button onClick={() => router.push(`/${locale}/products/create`)} className="flex items-center text-sm dark:bg-white dark:text-black p-1 rounded-md gap-1 px-2">
          <Plus className="size-4"/>
          {t("Add Product")}
        </Button>
        <select className="h-9 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring">
          <option value="all">{t("All Status")}</option>
          <option value="active">{t("Active")}</option>
          <option value="inactive">{t("Inactive")}</option>
        </select>
      </div>
      
    </div>
    )
}