import api from "@/lib/axios/client";
import type { UpdateOrderPayload } from "@/features/order/types/update-order";

// The spec defines order.update as PATCH (not PUT), JSON body.
export async function UpdateOrder(id: number, data: UpdateOrderPayload) {
  const response = await api.patch<{ message: string }>(
    `/api/staff/order/${id}`,
    data
  );
  return response.data;
}
