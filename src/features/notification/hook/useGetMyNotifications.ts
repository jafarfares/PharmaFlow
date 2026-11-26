"use client";

import { useQuery } from "@tanstack/react-query";
import { GetMyNotifications } from "@/features/notification/api/my-notifications/get-my-notifications";

export default function useGetMyNotifications(page: number, perPage: number = 10) {
  return useQuery({
    queryKey: ["my-notifications", page, perPage],
    queryFn: () => GetMyNotifications(page, perPage),
    placeholderData: (previousData) => previousData,
  });
}
