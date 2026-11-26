"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import HeaderGovernorate from "@/features/governorate/components/header/header";
import useGetGovernorates from "@/features/governorate/hooks/useGetGovernorates";
import useGovernorateColumns from "@/features/governorate/column";
import DataTable from "@/components/shared/data-table/data-table";
import Loading from "@/app/[locale]/loading";
import StaffError from "@/app/[locale]/error";

export default function Governorate() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const { data, isLoading, isError } = useGetGovernorates(page, pageSize);

  const t = useTranslations("Governorates");
  const columns = useGovernorateColumns();

  return (
    <div className="space-y-4 p-4">
      <HeaderGovernorate />

      {isLoading ? (
        <Loading />
      ) : isError ? (
        <StaffError message={t("Failed to load governorates")} />
      ) : (
        <DataTable
          columns={columns}
          data={data?.data ?? []}
          pagination={{
            currentPage: page,
            lastPage: data?.last_page ?? 1,
            total: data?.total ?? 0,
            onPageChange: setPage,
          pageSize,
          onPageSizeChange: (size: number) => {
            setPageSize(size);
            setPage(1);
          },
          }}
        />
      )}
    </div>
  );
}
