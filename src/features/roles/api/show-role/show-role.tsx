import api from "@/lib/axios/client";
import type { RoleDetail } from "../../types/role.type";

type RoleDetailResponse = RoleDetail | { data: RoleDetail };

export default async function ShowRole(id: number): Promise<RoleDetail> {
    const response = await api.get<RoleDetailResponse>(`/api/staff/role/${id}`);
    return "data" in response.data ? response.data.data : response.data;
}
