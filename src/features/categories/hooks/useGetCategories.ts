import {GetCategories} from "@/features/categories/api/get-categories/get-categories"
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";

export default function useGetCategories(page:number, perPage:number = 10, search = ""){
   return useQuery({
    queryKey:queryKeys.categories.list(page, perPage, search),
    queryFn: () => GetCategories(page, perPage, search),
    placeholderData: (previousData) => previousData,
   })
}