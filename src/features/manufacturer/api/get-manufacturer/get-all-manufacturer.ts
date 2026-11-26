import api from "@/lib/axios/client";
import type {ManufacturersResponse} from "@/features/manufacturer/types/get-all-manufacturer"
export async function GetManufacturer(page: number = 1, perPage: number = 10, search?: string){
    const response=await api.get<ManufacturersResponse>("/api/staff/manufacturer", {
      params: { page, per_page: perPage, ...(search ? { search } : {}) },
    });
    return response.data
}