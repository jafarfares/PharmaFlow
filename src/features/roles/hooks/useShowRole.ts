import { useQuery } from "@tanstack/react-query";
import GetRole from "@/features/roles/api/show-role/show-role";
import { queryKeys } from "@/lib/query-keys";

export default function useShowRole(id: number) {
  return useQuery({
    queryKey: queryKeys.roles.detail(id),
    queryFn: () => GetRole(id),
    enabled: Number.isInteger(id) && id > 0,
  });
}