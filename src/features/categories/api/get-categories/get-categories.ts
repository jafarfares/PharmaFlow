import api from "@/lib/axios/client";
import type { CategoriesResponse } from "@/features/categories/types/get-categories-type";
export async function GetCategories(page:number):Promise<CategoriesResponse>{
    const response=await api.get<CategoriesResponse>(`/api/staff/category?page=${page}`);
    return response.data;
}