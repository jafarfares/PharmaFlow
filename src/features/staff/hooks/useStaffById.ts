"use client";

import { useQuery } from "@tanstack/react-query";
import { getStaffById } from "@/features/staff/api/Get/url/getStaffById";
import { queryKeys } from "@/lib/query-keys";

export default function useStaffById(id: number) {
  return useQuery({
    queryKey: queryKeys.staff.detail(id),
    queryFn: () => getStaffById(id),
    enabled: Number.isInteger(id) && id > 0,
  });
}
