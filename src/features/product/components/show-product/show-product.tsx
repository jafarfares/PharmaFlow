
"use client";

import { useParams, useRouter } from "next/navigation";
import useShowProduct from "@/features/product/hook/useShowProduct";
import Loading from "@/app/[locale]/loading";
import Error from "@/app/[locale]/error"
import {
  ArrowLeft,
  Package,
  Tag,
  Factory,
  FlaskConical,
  Pill,
  Barcode,
  FileText,
  CalendarDays,
  CheckCircle2,
  XCircle,
  Image as ImageIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useTranslations } from "next-intl";
import Image from "next/image";

export default function ShowProduct() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const t = useTranslations("Products.show product");

  const productId = Number(params.id);

  const {
    data: product,
    isPending,
    isError,
  } = useShowProduct(productId);

  // Loading
  if (isPending) {
    return (
      <Loading/>
    );
  }

  // Error
  if (isError || !product) {
    return (
      <Error message="Failed to load product information."/>
    );
  }

  const primaryImage =
    product.media?.find((image) => image.is_primary) ??
    product.media?.[0];

  const otherImages =
    product.media?.filter((image) => image.id !== primaryImage?.id) ?? [];

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">

      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {t("Product Details")}
          </h1>

          <p className="text-sm text-muted-foreground">
           {t("View complete information about this product")}
          </p>
        </div>

        <Button
          variant="outline"
          onClick={() => router.back()}
          className="w-full sm:w-fit"
        >
          <ArrowLeft className="me-2 size-4" />
          {t("Back")}
        </Button>
      </div>

      {/* Product Overview */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

        {/* Product Images */}
        <Card className="overflow-hidden">
          <CardContent className="space-y-4 p-4 sm:p-6">

            <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-muted/50">
              {primaryImage ? (
                <img
                  src={primaryImage.url}
                  alt={product.name}
                  className="h-full w-full object-contain p-4"
                />
              ) : (
                <div className="flex flex-col items-center gap-3 text-muted-foreground">
                  <ImageIcon className="size-16" />
                  <span className="text-sm">{t("No product image")}</span>
                </div>
              )}

              <Badge
                variant={product.is_active ? "default" : "secondary"}
                className="absolute end-4 top-4 gap-1"
              >
                {product.is_active ? (
                  <CheckCircle2 className="size-3" />
                ) : (
                  <XCircle className="size-3" />
                )}
                {product.is_active ? "Active" : "Inactive"}
              </Badge>
            </div>

            {/* Additional Images */}
            {otherImages.length > 0 && (
              <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
                {otherImages.map((image) => (
                  <div
                    key={image.id}
                    className="flex aspect-square items-center justify-center overflow-hidden rounded-lg border bg-muted/30"
                  >
                    <img src={image.url}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Product Main Information */}
        <Card>
          <CardHeader className="space-y-4">
            <div className="flex items-center gap-2">
              <Badge variant="outline">
                {product.category?.name ?? "Uncategorized"}
              </Badge>

              <Badge
                variant={product.is_active ? "default" : "secondary"}
              >
                {product.is_active ? "Active" : "Inactive"}
              </Badge>
            </div>

            <div className="space-y-2">
              <CardTitle className="text-2xl leading-relaxed sm:text-3xl">
                {product.name}
              </CardTitle>

              <p className="text-sm text-muted-foreground">
                {product.scientific_name || "No scientific name"}
              </p>
            </div>
          </CardHeader>

          <CardContent className="space-y-5">
            <Separator />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              <InfoItem
                icon={<Barcode />}
                label={t("SKU")}
                value={product.sku}
              />

              <InfoItem
                icon={<Tag />}
                label={t("Brand Name")}
                value={product.brand_name}
              />

              <InfoItem
                icon={<Factory />}
                label={t("Manufacturer")}
                value={product.manufacturer?.name}
              />

              <InfoItem
                icon={<Package />}
                label={t("Category")}
                value={product.category?.name}
              />

              <InfoItem
                icon={<FlaskConical />}
                label={t("Compound")}
                value={product.compound}
              />

              <InfoItem
                icon={<Pill />}
                label={t("Dosage")}
                value={product.dosage}
              />

              <InfoItem
                icon={<Package />}
                label={t("Dosage Form")}
                value={product.dosage_form}
              />

            </div>
          </CardContent>
        </Card>
      </div>

      {/* Description */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <FileText className="size-5 text-muted-foreground" />
            {t("Product Description")}
          </CardTitle>
        </CardHeader>

        <CardContent>
          <p className="whitespace-pre-wrap text-sm leading-7 text-muted-foreground">
            {product.description || "No description available."}
          </p>
        </CardContent>
      </Card>

      {/* Additional Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <CalendarDays className="size-5 text-muted-foreground" />
            {t("Additional Information")}
          </CardTitle>
        </CardHeader>

        <CardContent className="grid gap-5 sm:grid-cols-2">
          <InfoItem
            icon={<CalendarDays />}
            label={t("Created At")}
            value={new Date(product.created_at).toLocaleDateString()}
          />

          <InfoItem
            icon={<CalendarDays />}
            label={t("Last Updated")}
            value={new Date(product.updated_at).toLocaleDateString()}
          />
        </CardContent>
      </Card>
    </main>
  );
}

// Reusable information component
function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string | number | null;
}) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
        {icon}
      </div>

      <div className="min-w-0 space-y-1">
        <p className="text-xs font-medium text-muted-foreground">
          {label}
        </p>

        <p className="break-words text-sm font-semibold">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );
}
