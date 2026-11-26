"use client";

import { useQuery } from "@tanstack/react-query";
import { GetMyNotifications } from "@/features/notification/api/my-notifications/get-my-notifications";
import { queryKeys } from "@/lib/query-keys";

export default function useGetMyNotifications(page: number, perPage: number = 10) {
  return useQuery({
    queryKey: queryKeys.notifications.myList(page, perPage),
    queryFn: () => GetMyNotifications(page, perPage),
    placeholderData: (previousData) => previousData,
  });
}
