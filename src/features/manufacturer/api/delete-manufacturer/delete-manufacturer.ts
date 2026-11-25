import api from "@/lib/axios/client";

export async function DeleteManufacturer(id:number){
    const response=await api.delete(`/api/staff/manufacturer/${id}`);
    return response.data;
}