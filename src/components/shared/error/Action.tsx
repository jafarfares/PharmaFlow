"use client";
import { Button } from "@/components/ui/button";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { useTranslations } from "next-intl";

export default function Action() {
  const t = useTranslations("Errors");

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button onClick={() => window.location.reload()}>
        <RefreshCw className="me-2 size-4" />
        {t("tryAgain")}
      </Button>

      <Button variant="outline" onClick={() => window.history.back()}>
        <ArrowLeft className="me-2 size-4 rtl:rotate-180" />
        {t("goBack")}
      </Button>
    </div>
  );
}
