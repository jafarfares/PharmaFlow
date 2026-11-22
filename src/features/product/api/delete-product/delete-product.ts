import api from "@/lib/axios/client";

export async function DeleteProduct(id:number){
    const response=await api.delete(`/api/staff/product/${id}`);
    return response.data
}