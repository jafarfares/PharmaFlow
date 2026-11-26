import api from "@/lib/axios/client";
import type { MyNotification } from "@/features/notification/types/notification";

export async function ShowMyNotification(id: string): Promise<MyNotification> {
  const response = await api.get<MyNotification>(
    `/api/staff/notification/my/${encodeURIComponent(id)}`
  );
  return response.data;
}
