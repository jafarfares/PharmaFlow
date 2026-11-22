
"use client";

import { useParams } from "next/navigation";
import { useRouter } from "@/i18n/navigation";
import axios from "axios";
import { toast } from "@/components/ui/toast";

import UpdateProductForms from "@/features/product/components/update-product/update-product";

import useShowProduct from "@/features/product/hook/useShowProduct";
import useProductLookups from "@/features/product/hook/useProductLookups";
import useUpdateProduct from "@/features/product/hook/useUpdateProduct";

import StaffError from "@/app/[locale]/error";

export default function UpdatePage() {
  const params = useParams<{ id: string }>();
  const productId = Number(params.id);
  const router = useRouter();

  // Fetch product
  const {
    data: product,
    isPending: isProductPending,
    isError: isProductError,
  } = useShowProduct(productId);

  // Fetch categories and manufacturers
  const {
    data: lookups,
    isPending: isLookupsPending,
    isError: isLookupsError,
  } = useProductLookups();

  // Update mutation
  const updateProduct = useUpdateProduct();

  // Loading
  if (isProductPending || isLookupsPending) {
    return (
      <div className="mx-auto max-w-6xl space-y-5 p-6">
        <div className="h-8 w-48 animate-pulse rounded bg-muted" />
        <div className="h-72 animate-pulse rounded-xl bg-muted" />
        <div className="h-72 animate-pulse rounded-xl bg-muted" />
      </div>
    );
  }

  // Error
  if (
    isProductError ||
    isLookupsError ||
    !product ||
    !lookups
  ) {
    return (
      <StaffError message="Failed to load product information." />
    );
  }

  // Map API response to form values
  const initialValues = {
    name: product.name ?? "",
    category_id: String(product.category_id ?? ""),
    manufacturer_id: String(product.manufacturer_id ?? ""),
    scientific_name: product.scientific_name ?? "",
    brand_name: product.brand_name ?? "",
    compound: product.compound ?? "",
    dosage: product.dosage ?? "",
    dosage_form: product.dosage_form ?? "",
    description: product.description ?? "",
    is_active: product.is_active ?? false,
  };

  return (
    <UpdateProductForms
      initialValues={initialValues}
      categories={lookups.categories}
      manufacturers={lookups.manufacturers}
      isPending={updateProduct.isPending}
      onSubmit={(values) => {
        updateProduct.mutate({
          id: productId,
          data: {
            name: values.name,
            category_id: Number(values.category_id),
            manufacturer_id: Number(values.manufacturer_id),
            scientific_name: values.scientific_name,
            brand_name: values.brand_name,
            compound: values.compound,
            dosage: values.dosage,
            dosage_form: values.dosage_form,
            description: values.description,
            is_active: values.is_active,
          },
        }, {
          onSuccess: () => {
            toast.add({
              type: "success",
              description: "تم تعديل المنتج بنجاح.",
              priority: "high",
            });
            router.replace("/products");
          },
          onError: (error) => {
            toast.add({
              type: "error",
              description: getUpdateProductErrorMessage(error),
              priority: "high",
            });
          },
        });
      }}
    />
  );
}

function getUpdateProductErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const responseData: unknown = error.response?.data;
    if (responseData && typeof responseData === "object") {
      const data = responseData as {
        message?: unknown;
        errors?: Record<string, unknown>;
      };

      if (typeof data.message === "string") return data.message;

      if (data.errors && typeof data.errors === "object") {
        for (const value of Object.values(data.errors)) {
          if (typeof value === "string") return value;
          if (Array.isArray(value) && typeof value[0] === "string") {
            return value[0];
          }
        }
      }
    }
  }

  return error instanceof Error
    ? error.message
    : "فشل تعديل المنتج. حاول مرة أخرى.";
}
