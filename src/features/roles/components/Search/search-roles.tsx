
"use client";

import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import type { Role } from "@/features/roles/types/role.type";

type SearchRoolsProps = {
  globalFilter: string;
  setGlobalFilter: (value: string) => void;
  selectedCount: number;
  data: Role[];
};

export default function SearchRools({
  globalFilter,
  setGlobalFilter,
  selectedCount,
  data,
}: SearchRoolsProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-sm">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          placeholder="Search roles..."
          value={globalFilter}
          onChange={(event) => setGlobalFilter(event.target.value)}
          className="pl-9"
        />
      </div>

      <div className="text-sm text-muted-foreground">
        {selectedCount} of {data.length} row(s) selected
      </div>
    </div>
  );
}
