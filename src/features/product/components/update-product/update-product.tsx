
"use client";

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
          Edit Product
        </h1>
        <p className="text-sm text-muted-foreground">
          Update product information and manage its details.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Basic Information */}
        <section className="rounded-xl border bg-card p-4 shadow-sm sm:p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold">
              Basic Information
            </h2>
            <p className="text-sm text-muted-foreground">
              Edit the main product information.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            <div className="space-y-2">
              <Label htmlFor="name">Product Name</Label>
              <Input
                id="name"
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="scientific_name">Scientific Name</Label>
              <Input
                id="scientific_name"
                value={form.scientific_name}
                onChange={(e) =>
                  handleChange("scientific_name", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="brand_name">Brand Name</Label>
              <Input
                id="brand_name"
                value={form.brand_name}
                onChange={(e) =>
                  handleChange("brand_name", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="compound">Compound</Label>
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
              Product Classification
            </h2>
            <p className="text-sm text-muted-foreground">
              Manage category, manufacturer and dosage information.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            <div className="space-y-2">
              <Label htmlFor="category_id">Category</Label>
              <select
                id="category_id"
                value={form.category_id}
                onChange={(e) =>
                  handleChange("category_id", e.target.value)
                }
                required
                className="h-10 w-full rounded-md border bg-background px-3 text-sm"
              >
                <option value="">Select category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="manufacturer_id">Manufacturer</Label>
              <select
                id="manufacturer_id"
                value={form.manufacturer_id}
                onChange={(e) =>
                  handleChange("manufacturer_id", e.target.value)
                }
                required
                className="h-10 w-full rounded-md border bg-background px-3 text-sm"
              >
                <option value="">Select manufacturer</option>
                {manufacturers.map((manufacturer) => (
                  <option key={manufacturer.id} value={manufacturer.id}>
                    {manufacturer.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="dosage">Dosage</Label>
              <Input
                id="dosage"
                value={form.dosage}
                onChange={(e) =>
                  handleChange("dosage", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dosage_form">Dosage Form</Label>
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
            <h2 className="text-lg font-semibold">Description</h2>
            <p className="text-sm text-muted-foreground">
              Edit the product description.
            </p>
          </div>

          <Textarea
            value={form.description}
            onChange={(e) =>
              handleChange("description", e.target.value)
            }
            rows={5}
            placeholder="Write product description..."
          />
        </section>

        {/* Status */}
        <section className="rounded-xl border bg-card p-4 shadow-sm sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-semibold">Product Status</h2>
              <p className="text-sm text-muted-foreground">
                Enable or disable this product.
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
            Reset Changes
          </Button>

          <Button type="submit" disabled={isPending}>
            {isPending ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Updating...
              </>
            ) : (
              <>
                <Save className="mr-2 size-4" />
                Update Product
              </>
            )}
          </Button>
        </div>

      </form>
    </main>
  );
}
