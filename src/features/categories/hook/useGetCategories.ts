import {GetCategories} from "@/features/categories/api/get-categories/get-categories"
import { useQuery } from "@tanstack/react-query";

export default function useGetCategories(page:number){
   return useQuery({
    queryKey:["categories",page],
    queryFn: () => GetCategories(page),
    placeholderData: (previousData) => previousData,
   })
}