import { z } from "zod";

export const createRoleSchema = z.object({
  organization_type: z.string().min(1),
  organization_id: z.number().int().positive(),
  name: z.string().trim().min(1).max(100),
  is_admin: z.boolean(),
  permission_ids: z.array(z.number().int().positive()),
});

export type CreateRoleFormValues = z.infer<
  typeof createRoleSchema
>;