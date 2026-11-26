"use client";

import { useQuery } from "@tanstack/react-query";
import { GetNotifications } from "@/features/notification/api/get-notifications/get-notifications";

export default function useGetNotifications(page: number, perPage: number = 10) {
  return useQuery({
    queryKey: ["notifications", page, perPage],
    queryFn: () => GetNotifications(page, perPage),
    placeholderData: (previousData) => previousData,
  });
}
