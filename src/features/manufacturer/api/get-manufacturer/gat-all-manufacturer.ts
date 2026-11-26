import api from "@/lib/axios/client";
import type {ManufacturersResponse} from "@/features/manufacturer/types/get-all-manufacturer"
export async function GetManufacturer(page: number = 1, perPage: number = 10){
    const response=await api.get<ManufacturersResponse>(`/api/staff/manufacturer?page=${page}&per_page=${perPage}`);
    return response.data
}