import api from "@/lib/axios/client";
import type { SlidersResponse } from "@/features/slider/types/get-all-sliders";

export async function GetSliders(
  page: number = 1,
  perPage: number = 10,
  filters: { is_active?: number; status?: number } = {}
) {
  const response = await api.get<SlidersResponse>(
    `/api/staff/slider?${new URLSearchParams({
      page: String(page),
      per_page: String(perPage),
      ...Object.fromEntries(
        Object.entries(filters)
          .filter(([, value]) => value !== undefined)
          .map(([key, value]) => [key, String(value)])
      ),
    })}`
  );
  return response.data;
}
