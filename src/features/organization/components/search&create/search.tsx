import { Input } from "@/components/ui/input";
import { SearchIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  ORGANIZATION_STATUS_VALUES,
  ORGANIZATION_TYPES,
} from "@/features/organization/utils/organization-utils";

interface SearchProps {
  search: string;
  onSearchChange: (value: string) => void;
  type: string;
  onTypeChange: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
}

const selectClass =
  "h-9 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring";

export default function Search({
  search,
  onSearchChange,
  type,
  onTypeChange,
  status,
  onStatusChange,
}: SearchProps) {
  const t = useTranslations("Establishments");

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-sm">
        <SearchIcon className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          placeholder={t("Search Establishment")}
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <select
          value={type}
          onChange={(e) => onTypeChange(e.target.value)}
          className={selectClass}
        >
          <option value="all">{t("All Types")}</option>
          {ORGANIZATION_TYPES.map((value) => (
            <option key={value} value={value}>
              {t(`types.${value}`)}
            </option>
          ))}
        </select>
        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          className={selectClass}
        >
          <option value="all">{t("All Status")}</option>
          {ORGANIZATION_STATUS_VALUES.map((value) => (
            <option key={value} value={value}>
              {t("statusValue", { value })}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
