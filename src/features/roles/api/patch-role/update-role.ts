import api from "@/lib/axios/client";
import {UpdateRoleFormValues} from "@/features/roles/components/update/schema/update-schema"

export type UpdateRoleProps = {
  id: number;
  data: UpdateRoleFormValues;
};

export async function UpdateRole({id,data}:UpdateRoleProps){
    const response=await api.patch(`/api/staff/role/${id}`,{
        data
    })
    return response.data
}