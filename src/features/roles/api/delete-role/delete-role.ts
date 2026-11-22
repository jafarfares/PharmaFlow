import api from "@/lib/axios/client";
export interface DeleteRoleProps{
   id:number
}
export default async function DeleteRole({id}:DeleteRoleProps){
    const response=await api.delete(`/api/staff/role/${id}`);
    return response.data
}