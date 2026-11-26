"use client";

import { useQuery } from "@tanstack/react-query";
import { GetUnreadNotificationCount } from "@/features/notification/api/my-notifications/get-unread-count";

export const UNREAD_COUNT_QUERY_KEY = ["my-notifications-unread-count"] as const;

export default function useGetUnreadNotificationCount() {
  return useQuery({
    queryKey: UNREAD_COUNT_QUERY_KEY,
    queryFn: GetUnreadNotificationCount,
    select: (data) => data.unread_count,
    // No polling: the count is refreshed on window focus (default),
    // and after every read / delete mutation through query invalidation.
    staleTime: 60_000,
  });
}
