import { useQuery } from "@tanstack/react-query";
import GetRoles from "@/features/roles/api/get-all-roles/get-roles";

export function useGetRoles(page: number = 1, pageSize: number = 5) {
  return useQuery({
    queryKey: ["roles", page, pageSize],
    queryFn: () => GetRoles(page, pageSize),
    // Always reload when returning to the roles table after creating a role.
    // refetchOnMount: "always",
  });
}
