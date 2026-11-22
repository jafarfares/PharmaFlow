import api from "@/lib/axios/client";
import type {RolesResponse} from "@/features/roles/types/role.type"
export default async function GetRoles(page:number=1,pageSize: number = 5):Promise<RolesResponse> {
    const response=await api.get<RolesResponse>("/api/staff/role",{
        params:{
            page,
            per_page: pageSize,
        }
    })
    return response.data
}