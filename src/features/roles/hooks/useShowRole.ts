import { useQuery } from "@tanstack/react-query";
import GetRole from "@/features/roles/api/show-role/show-role";

export default function useShowRole(id: number) {
  return useQuery({
    queryKey: ["role", id],
    queryFn: () => GetRole(id),
    enabled: Number.isInteger(id) && id > 0,
  });
}