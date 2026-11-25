import api from "@/lib/axios/client";
import type {ManufacturersResponse} from "@/features/manufacturer/types/get-all-manufacturer"
export async function GetManufacturer(page: number = 1){
    const response=await api.get<ManufacturersResponse>(`/api/staff/manufacturer?page=${page}`);
    return response.data
}