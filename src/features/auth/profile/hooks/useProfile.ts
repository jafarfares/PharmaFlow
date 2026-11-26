"use client";

import { useQuery } from "@tanstack/react-query";
import Profile from "@/features/auth/profile/api/porofile";
import { queryKeys } from "@/lib/query-keys";

export function useProfile() {
  return useQuery({
    queryKey: queryKeys.profile,
    queryFn: Profile,
  });
}