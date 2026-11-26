
"use client";

import { useParams, useRouter } from "next/navigation";
import useShowProduct from "@/features/product/hooks/useShowProduct";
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
import ImageGallery from "@/components/shared/image-gallery";

export default function ShowProduct() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const t = useTranslations("Products.show product");
  const tStatus = useTranslations("Products");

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
      <Error message={t("loadFailed")}/>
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
          <CardContent className="p-4 sm:p-6">
            <ImageGallery
              images={(product.media ?? []).slice().sort(
                (x, y) => Number(y.id === primaryImage?.id) - Number(x.id === primaryImage?.id),
              )}
              alt={product.name}
              emptyLabel={t("No product image")}
              overlay={
                <Badge
                  variant={product.is_active ? "default" : "secondary"}
                  className="gap-1"
                >
                  {product.is_active ? (
                    <CheckCircle2 className="size-3" />
                  ) : (
                    <XCircle className="size-3" />
                  )}
                  {product.is_active ? tStatus("Active") : tStatus("Inactive")}
                </Badge>
              }
            />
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
                {product.scientific_name || t("noScientificName")}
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
            {product.description || t("noDescription")}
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
  const t = useTranslations("Products.show product");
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
          {value || t("notProvided")}
        </p>
      </div>
    </div>
  );
}
