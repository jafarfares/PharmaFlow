import api from "@/lib/axios/client";
import type { CategoriesResponse } from "@/features/categories/types/get-categories-type";
export async function GetCategories(page:number, perPage:number = 10, search?:string):Promise<CategoriesResponse>{
    const response=await api.get<CategoriesResponse>("/api/staff/category", {
      params: { page, per_page: perPage, ...(search ? { search } : {}) },
    });
    return response.data;
}