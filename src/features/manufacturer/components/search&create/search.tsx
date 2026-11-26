"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, SearchIcon } from "lucide-react";
import { useTranslations } from "next-intl";

interface SearchProps {
  onAdd: () => void;
  search: string;
  onSearchChange: (value: string) => void;
}

export default function Search({ onAdd, search, onSearchChange }: SearchProps) {
  const t = useTranslations("Manufacturer");

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-sm">
        <SearchIcon className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          placeholder={t("Search Manufacturer")}
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="ps-9"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" onClick={onAdd}>
          <Plus className="size-4" />
          {t("Add Manufacturer")}
        </Button>
      </div>
    </div>
  );
}