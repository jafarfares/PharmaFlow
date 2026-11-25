import api from "@/lib/axios/client";

export async function DeleteCategories(id:number){
    const response=await api.delete(`/api/staff/category/${id}`);
    return response.data
}