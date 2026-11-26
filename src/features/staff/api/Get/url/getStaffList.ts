import api from "@/lib/axios/client";
import type { StaffResponse } from "@/features/staff/types/staff.type";

export async function getStaffList(): Promise<StaffResponse> {
  const response = await api.get<StaffResponse>("/api/staff/", {
    params: { per_page: 100 },
  });
  return response.data;
}
