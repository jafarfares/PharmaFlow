import api from "@/lib/axios/client";
import type { GovernoratesResponse } from "@/features/governorate/types/get-all-governorates";

export async function GetGovernorates(page: number = 1, perPage: number = 10) {
  const response = await api.get<GovernoratesResponse>(
    `/api/staff/governorate?page=${page}&per_page=${perPage}`
  );
  return response.data;
}
