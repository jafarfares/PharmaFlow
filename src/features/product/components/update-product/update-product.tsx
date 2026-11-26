"use client";

import { useTranslations } from "next-intl";

import { useEffect, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Save, Loader2 } from "lucide-react";

export interface UpdateProductFormValues {
  name: string;
  category_id: string;
  manufacturer_id: string;
  scientific_name: string;
  brand_name: string;
  compound: string;
  dosage: string;
  dosage_form: string;
  description: string;
  is_active: boolean;
}

interface LookupOption {
  id: number;
  name: string;
}

interface UpdateProductFormsProps {
  initialValues: UpdateProductFormValues;
  categories: LookupOption[];
  manufacturers: LookupOption[];
  isPending?: boolean;
  onSubmit: (values: UpdateProductFormValues) => void;
}

export default function UpdateProductForms({
  initialValues,
  categories,
  manufacturers,
  isPending = false,
  onSubmit,
}: UpdateProductFormsProps) {
  const t = useTranslations("ProductUpdateForm");
  const [form, setForm] = useState(initialValues);

  // تحديث النموذج عندما تصل بيانات المنتج من API
  useEffect(() => {
    setForm(initialValues);
  }, [initialValues]);

  function handleChange(
    field: keyof UpdateProductFormValues,
    value: string | boolean
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit(form);
  }

  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 p-4 sm:p-6">

      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">
          {t("editProduct")}
        </h1>
        <p className="text-sm text-muted-foreground">
          {t("updateProductInformationAndManageIts")}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Basic Information */}
        <section className="rounded-xl border bg-card p-4 shadow-sm sm:p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold">
              {t("basicInformation")}
            </h2>
            <p className="text-sm text-muted-foreground">
              {t("editTheMainProductInformation")}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            <div className="space-y-2">
              <Label htmlFor="name">{t("productName")}</Label>
              <Input
                id="name"
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="scientific_name">{t("scientificName")}</Label>
              <Input
                id="scientific_name"
                value={form.scientific_name}
                onChange={(e) =>
                  handleChange("scientific_name", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="brand_name">{t("brandName")}</Label>
              <Input
                id="brand_name"
                value={form.brand_name}
                onChange={(e) =>
                  handleChange("brand_name", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="compound">{t("compound")}</Label>
              <Input
                id="compound"
                value={form.compound}
                onChange={(e) =>
                  handleChange("compound", e.target.value)
                }
              />
            </div>

          </div>
        </section>

        {/* Classification */}
        <section className="rounded-xl border bg-card p-4 shadow-sm sm:p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold">
              {t("productClassification")}
            </h2>
            <p className="text-sm text-muted-foreground">
              {t("manageCategoryManufacturerAndDosageInformation")}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            <div className="space-y-2">
              <Label htmlFor="category_id">{t("category")}</Label>
              <select
                id="category_id"
                value={form.category_id}
                onChange={(e) =>
                  handleChange("category_id", e.target.value)
                }
                required
                className="h-10 w-full rounded-md border bg-background px-3 text-sm"
              >
                <option value="">{t("selectCategory")}</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="manufacturer_id">{t("manufacturer")}</Label>
              <select
                id="manufacturer_id"
                value={form.manufacturer_id}
                onChange={(e) =>
                  handleChange("manufacturer_id", e.target.value)
                }
                required
                className="h-10 w-full rounded-md border bg-background px-3 text-sm"
              >
                <option value="">{t("selectManufacturer")}</option>
                {manufacturers.map((manufacturer) => (
                  <option key={manufacturer.id} value={manufacturer.id}>
                    {manufacturer.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="dosage">{t("dosage")}</Label>
              <Input
                id="dosage"
                value={form.dosage}
                onChange={(e) =>
                  handleChange("dosage", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dosage_form">{t("dosageForm")}</Label>
              <Input
                id="dosage_form"
                value={form.dosage_form}
                onChange={(e) =>
                  handleChange("dosage_form", e.target.value)
                }
              />
            </div>

          </div>
        </section>

        {/* Description */}
        <section className="rounded-xl border bg-card p-4 shadow-sm sm:p-6">
          <div className="mb-5">
            <h2 className="text-lg font-semibold">{t("description")}</h2>
            <p className="text-sm text-muted-foreground">
              {t("editTheProductDescription")}
            </p>
          </div>

          <Textarea
            value={form.description}
            onChange={(e) =>
              handleChange("description", e.target.value)
            }
            rows={5}
            placeholder={t("writeProductDescription")}
          />
        </section>

        {/* Status */}
        <section className="rounded-xl border bg-card p-4 shadow-sm sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-semibold">{t("productStatus")}</h2>
              <p className="text-sm text-muted-foreground">
                {t("enableOrDisableThisProduct")}
              </p>
            </div>

            <Switch
              checked={form.is_active}
              onCheckedChange={(checked) =>
                handleChange("is_active", checked)
              }
            />
          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            disabled={isPending}
            onClick={() => setForm(initialValues)}
          >
            {t("resetChanges")}
          </Button>

          <Button type="submit" disabled={isPending}>
            {isPending ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                {t("updating")}
              </>
            ) : (
              <>
                <Save className="mr-2 size-4" />
                {t("updateProduct")}
              </>
            )}
          </Button>
        </div>

      </form>
    </main>
  );
}
