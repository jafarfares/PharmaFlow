import {GetCategories} from "@/features/categories/api/get-categories/get-categories"
import { useQuery } from "@tanstack/react-query";

export default function useGetCategories(page:number, perPage:number = 10){
   return useQuery({
    queryKey:["categories",page,perPage],
    queryFn: () => GetCategories(page, perPage),
    placeholderData: (previousData) => previousData,
   })
}