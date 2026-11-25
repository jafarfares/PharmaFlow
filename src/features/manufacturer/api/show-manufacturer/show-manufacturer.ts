import api from "@/lib/axios/client";
import {Manufacturer} from "@/features/manufacturer/types/show-manufactuurer"
export async function ShowManufacturer(id:number):Promise<Manufacturer>{
    const response=await api.get<Manufacturer>(`/api/staff/manufacturer/${id}`);
    return response.data;
}