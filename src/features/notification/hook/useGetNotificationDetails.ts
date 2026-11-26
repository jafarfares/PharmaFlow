"use client";

import { useQuery } from "@tanstack/react-query";
import { ShowMyNotification } from "@/features/notification/api/my-notifications/show-my-notification";

export default function useGetNotificationDetails(id: string) {
  return useQuery({
    queryKey: ["my-notification", id],
    queryFn: () => ShowMyNotification(id),
    enabled: id.length > 0,
  });
}
