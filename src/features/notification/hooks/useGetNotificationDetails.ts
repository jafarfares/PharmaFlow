"use client";

import { useQuery } from "@tanstack/react-query";
import { ShowMyNotification } from "@/features/notification/api/my-notifications/show-my-notification";
import { queryKeys } from "@/lib/query-keys";

export default function useGetNotificationDetails(id: string) {
  return useQuery({
    queryKey: queryKeys.notifications.myDetail(id),
    queryFn: () => ShowMyNotification(id),
    enabled: id.length > 0,
  });
}
