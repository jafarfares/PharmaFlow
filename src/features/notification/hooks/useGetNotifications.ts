"use client";

import { useQuery } from "@tanstack/react-query";
import { GetNotifications } from "@/features/notification/api/get-notifications/get-notifications";
import { queryKeys } from "@/lib/query-keys";

export default function useGetNotifications(page: number, perPage: number = 10) {
  return useQuery({
    queryKey: queryKeys.notifications.list(page, perPage),
    queryFn: () => GetNotifications(page, perPage),
    placeholderData: (previousData) => previousData,
  });
}
