import { z } from "zod";

export const updateRoleSchema = z.object({
  name: z.string().trim().min(1, "اسم الدور مطلوب.").max(100, "يجب ألا يتجاوز اسم الدور 100 حرف."),
  is_admin: z.boolean(),
  permission_ids: z.array(z.number().int().positive()),
});

export type UpdateRoleFormValues = z.infer<typeof updateRoleSchema>;
