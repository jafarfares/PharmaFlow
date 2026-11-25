import api from "@/lib/axios/client";
import {updateCategories} from "@/features/categories/types/update-categories-type"

export default async function UpdateCategories(id:number,data:updateCategories){


    const formData = new FormData();

  formData.append("name", data.name);

  if (data.path) {
    formData.append("path", data.path);
  }
    const response=await api.patch(`/api/staff/category/${id}`,
        formData, {
  headers: { "Content-Type": "multipart/form-data" },
  transformRequest: [(data) => data],
});
    return response.data
}