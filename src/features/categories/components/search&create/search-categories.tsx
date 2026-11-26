"use client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, SearchIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import CreateCategoryDialog from "@/features/categories/components/Dialog/create-category-dialog";
interface SearchProps {
  search: string;
  onSearchChange: (value: string) => void;
}

export default function Search({ search, onSearchChange }: SearchProps) {
  const t = useTranslations("Categories");
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-sm">
        <SearchIcon className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          placeholder={t("Search Caregorie")}
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="ps-9"
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={() => setOpen(true)}>
          <Plus className="size-4" />
          {t("Add Caregorie")}
        </Button>

        <CreateCategoryDialog open={open} onOpenChange={setOpen} />
      </div>
    </div>
  );
}
