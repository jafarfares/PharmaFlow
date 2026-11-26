import api from "@/lib/axios/client";
import type { CategoriesResponse } from "@/features/categories/types/get-categories-type";
export async function GetCategories(page:number, perPage:number = 10):Promise<CategoriesResponse>{
    const response=await api.get<CategoriesResponse>(`/api/staff/category?page=${page}&per_page=${perPage}`);
    return response.data;
}