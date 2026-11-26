"use client";

import { useQuery } from "@tanstack/react-query";
import { getStaffList } from "@/features/staff/api/Get/url/getStaffList";
import { queryKeys } from "@/lib/query-keys";

export default function useStaffList() {
  return useQuery({
    queryKey: queryKeys.staff.all,
    queryFn: getStaffList,
  });
}
