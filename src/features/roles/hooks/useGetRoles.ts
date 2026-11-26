import { useQuery } from "@tanstack/react-query";
import GetRoles from "@/features/roles/api/get-all-roles/get-roles";
import { queryKeys } from "@/lib/query-keys";

export function useGetRoles(page: number = 1, pageSize: number = 5) {
  return useQuery({
    queryKey: queryKeys.roles.list(page, pageSize),
    queryFn: () => GetRoles(page, pageSize),
    // Always reload when returning to the roles table after creating a role.
    // refetchOnMount: "always",
  });
}
