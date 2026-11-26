"use client";

import { useQuery } from "@tanstack/react-query";
import { GetUnreadNotificationCount } from "@/features/notification/api/my-notifications/get-unread-count";
import { queryKeys } from "@/lib/query-keys";


export default function useGetUnreadNotificationCount() {
  return useQuery({
    queryKey: queryKeys.notifications.unreadCount,
    queryFn: GetUnreadNotificationCount,
    select: (data) => data.unread_count,
    // No polling: the count is refreshed on window focus (default),
    // and after every read / delete mutation through query invalidation.
    staleTime: 60_000,
  });
}
