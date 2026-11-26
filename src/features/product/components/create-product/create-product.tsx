"use client";

import { useTranslations } from "next-intl";

import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Upload, X, ImagePlus, PackagePlus } from "lucide-react";
import HeadCreatePage from "@/features/product/components/create-product/header";
import HeadBasicInformation from "@/features/product/components/create-product/head-basic-information";
import HeadPharmaceuticalDetails from "@/features/product/components/create-product/head-pharmaceutical-details";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import useCreateProduct from "@/features/product/hook/useCreateProduct";
import useProductLookups from "@/features/product/hook/useProductLookups";

export default function CreateProductForm() {
  const t = useTranslations("ProductForm");
  const createProduct = useCreateProduct();
  const lookups = useProductLookups();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    name: "",
    scientific_name: "",
    brand_name: "",
    category_id: "",
    manufacturer_id: "",
    compound: "",
    dosage: "",
    dosage_form: "",
    description: "",
  });

  const [images, setImages] = useState<File[]>([]);
  const [primaryIndex, setPrimaryIndex] = useState(0);
  const [isActive, setIsActive] = useState(true);
  const [previews, setPreviews] = useState<string[]>([]);
  const [validationError, setValidationError] = useState("");

  const createErrorMessage = getCreateProductError(createProduct.error, t("creationFailed"));

  // Generate image previews
  useEffect(() => {
    const urls = images.map((image) => URL.createObjectURL(image));

    setPreviews(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [images]);

  // Open file picker
  async function handleImageUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);

    if (!files.length) return;

    const validImages = files.filter((file) => file.type.startsWith("image/"));

    event.target.value = "";

    try {
      const normalizedImages = await Promise.all(validImages.map(toJpegFile));
      setImages((prev) => [...prev, ...normalizedImages]);
      setValidationError("");
    } catch {
      setValidationError(
        "One of the selected images could not be converted. Choose a JPG or PNG image.",
      );
    }
  }

  // Remove image
  function removeImage(index: number) {
    setImages((prev) => prev.filter((_, i) => i !== index));

    setPrimaryIndex((prev) => {
      if (index === prev) return 0;
      if (index < prev) return prev - 1;
      return prev;
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidationError("");
    if (!images.length) {
      setValidationError(t("pleaseUploadAtLeastOneProduct"));
      return;
    }

    createProduct.mutate(
      {
        name: form.name.trim(),
        scientific_name: form.scientific_name.trim(),
        ...(form.brand_name.trim() && { brand_name: form.brand_name.trim() }),
        category_id: Number(form.category_id),
        manufacturer_id: Number(form.manufacturer_id),
        compound: form.compound.trim(),
        dosage: form.dosage.trim(),
        dosage_form: form.dosage_form,
        is_active: isActive,
        ...(form.description.trim() && {
          description: form.description.trim(),
        }),
        primary_index: primaryIndex,
        images,
      },
      {
        onSuccess: () => {
          setForm({
            name: "",
            scientific_name: "",
            brand_name: "",
            category_id: "",
            manufacturer_id: "",
            compound: "",
            dosage: "",
            dosage_form: "",
            description: "",
          });
          setImages([]);
          setPrimaryIndex(0);
          setIsActive(true);
        },
      },
    );
  }

  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Header */}
        <HeadCreatePage />

        {/* Basic Information */}
        <section className="rounded-xl border bg-card p-5 sm:p-6 space-y-5">
          <HeadBasicInformation />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField label={t("productName")}>
              <Input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder={t("enterProductName")}
              />
            </FormField>

            <FormField label={t("scientificName")}>
              <Input
                required
                value={form.scientific_name}
                onChange={(e) =>
                  setForm({ ...form, scientific_name: e.target.value })
                }
                placeholder={t("enterScientificName")}
              />
            </FormField>

            <FormField label={t("brandName")}>
              <Input
                value={form.brand_name}
                onChange={(e) =>
                  setForm({ ...form, brand_name: e.target.value })
                }
                placeholder={t("enterBrandName")}
              />
            </FormField>

            <FormField label={t("category")}>
              <select
                required
                value={form.category_id}
                onChange={(e) =>
                  setForm({ ...form, category_id: e.target.value })
                }
                disabled={lookups.isPending || lookups.isError}
                className="h-9 w-full rounded-md border bg-background px-3 text-sm"
              >
                <option value="">
                  {lookups.isPending
                    ? "Loading categories..."
                    : t("selectCategory")}
                </option>
                {lookups.data?.categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label={t("manufacturer")}>
              <select
                required
                value={form.manufacturer_id}
                onChange={(e) =>
                  setForm({ ...form, manufacturer_id: e.target.value })
                }
                disabled={lookups.isPending || lookups.isError}
                className="h-9 w-full rounded-md border bg-background px-3 text-sm"
              >
                <option value="">
                  {lookups.isPending
                    ? "Loading manufacturers..."
                    : t("selectManufacturer")}
                </option>
                {lookups.data?.manufacturers.map((manufacturer) => (
                  <option key={manufacturer.id} value={manufacturer.id}>
                    {manufacturer.name}
                  </option>
                ))}
              </select>
            </FormField>
          </div>
        </section>

        {/* Pharmaceutical Details */}
        <section className="rounded-xl border bg-card p-5 sm:p-6 space-y-5">
          <HeadPharmaceuticalDetails />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField label={t("compound")}>
              <Input
                required
                value={form.compound}
                onChange={(e) => setForm({ ...form, compound: e.target.value })}
                placeholder={t("enterCompound")}
              />
            </FormField>

            <FormField label={t("dosage")}>
              <Input
                required
                value={form.dosage}
                onChange={(e) => setForm({ ...form, dosage: e.target.value })}
                placeholder={t("eG500Mg")}
              />
            </FormField>

            <FormField label={t("dosageForm")}>
              <Input
                required
                 value={form.dosage_form}
                onChange={(e) =>
                  setForm({ ...form, dosage_form: e.target.value })
                }
                placeholder={t("enterDosageForm")}
              />
              {/* <input
                type="text"
                required
                value={form.dosage_form}
                onChange={(e) =>
                  setForm({ ...form, dosage_form: e.target.value })
                }
                placeholder={t("enterDosageForm")}
                className="h-10 w-full rounded-md border bg-background px-3 text-sm"
              /> */}
            </FormField>

            <div className="sm:col-span-2">
              <FormField label={t("description")}>
                <Textarea
                  placeholder={t("enterProductDescription")}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  rows={4}
                  className="resize-none"
                />
              </FormField>
            </div>
          </div>
        </section>

        {/* Product Images */}
        <section className="rounded-xl border bg-card p-5 sm:p-6 space-y-5">
          <div>
            <h2 className="text-lg font-semibold">{t("productImages")}</h2>
            <p className="text-sm text-muted-foreground">
              {t("uploadImagesAndChooseThePrimary")}
            </p>
          </div>

          {/* Upload Area */}
          <div
            onClick={() => fileInputRef.current?.click()}
            className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed p-8 text-center transition-colors hover:bg-muted/50"
          >
            <div className="rounded-full bg-muted p-3">
              <ImagePlus className="size-6 text-muted-foreground" />
            </div>

            <div>
              <p className="text-sm font-medium">{t("clickToUploadImages")}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {t("selectOneOrMultipleImages")}
              </p>
            </div>

            <Button type="button" variant="outline" size="sm">
              <Upload className="size-4" />
              {t("browseImages")}
            </Button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              hidden
              aria-label={t("uploadProductImages")}
              onChange={handleImageUpload}
            />
          </div>

          {/* Image Preview */}
          {previews.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium">{t("uploadedImages")}</h3>
                <span className="text-xs text-muted-foreground">
                  {images.length} images
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {previews.map((preview, index) => (
                  <div
                    key={preview}
                    className={`group relative overflow-hidden rounded-lg border ${
                      primaryIndex === index ? "ring-2 ring-primary" : ""
                    }`}
                  >
                    <img
                      src={preview}
                      alt={`Product ${index + 1}`}
                      className="aspect-square w-full object-cover"
                    />

                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute right-2 top-2 rounded-full bg-background p-1.5 shadow opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                      aria-label={t("removeImage")}
                    >
                      <X className="size-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setPrimaryIndex(index)}
                      className={`absolute bottom-0 left-0 w-full p-2 text-xs font-medium transition-colors ${
                        primaryIndex === index
                          ? "bg-primary text-primary-foreground"
                          : "bg-background/90 hover:bg-muted"
                      }`}
                    >
                      {primaryIndex === index
                        ? "Primary Image"
                        : t("setAsPrimary")}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="rounded-xl border bg-card p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-semibold">{t("productStatus")}</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {t("controlWhetherThisProductIsActive")}
              </p>
            </div>
            <Switch checked={isActive} onCheckedChange={setIsActive} />
          </div>
        </section>

        {/* Footer Actions */}
        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => window.history.back()}
          >
            {t("cancel")}
          </Button>

          <Button type="submit" disabled={createProduct.isPending}>
            <PackagePlus className="size-4" />
            {createProduct.isPending ? t("creating") : t("createProduct")}
          </Button>
        </div>
        {createProduct.isError && (
          <p role="alert" className="text-sm text-destructive">
            {createErrorMessage}
          </p>
        )}
        {validationError && (
          <p role="alert" className="text-sm text-destructive">
            {validationError}
          </p>
        )}
        {lookups.isError && (
          <p role="alert" className="text-sm text-destructive">
            {t("lookupError")}
          </p>
        )}
        {createProduct.isSuccess && (
          <p role="status" className="text-sm text-green-600">
            {t("productCreatedSuccessfully")}
          </p>
        )}
      </form>
    </main>
  );
}

async function toJpegFile(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file);
  const maxDimension = 2000;
  const scale = Math.min(
    1,
    maxDimension / Math.max(bitmap.width, bitmap.height),
  );
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));

  const context = canvas.getContext("2d");
  if (!context) {
    bitmap.close();
    throw new Error("Could not prepare image.");
  }

  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const jpegBlob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) =>
        blob ? resolve(blob) : reject(new Error("JPEG conversion failed.")),
      "image/jpeg",
      0.9,
    );
  });

  const baseName = file.name.replace(/\.[^.]+$/, "") || "product-image";
  return new File([jpegBlob], `${baseName}.jpg`, { type: "image/jpeg" });
}

function getCreateProductError(error: unknown, fallback: string): string {
  if (!axios.isAxiosError(error)) {
    return error instanceof Error ? error.message : fallback;
  }

  const response = error.response?.data as
    | { message?: string; errors?: Record<string, string | string[]> }
    | undefined;
  const validationMessages = Object.values(response?.errors ?? {}).flatMap(
    (messages) => (Array.isArray(messages) ? messages : [messages]),
  );

  return (
    validationMessages.join(", ") ||
    response?.message ||
    error.message ||
    fallback
  );
}

// Reusable field
function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0 space-y-2">
      <Label>{label}</Label>
      {children}
    </div>
  );
}
