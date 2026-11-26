import { z } from "zod";

export const StaffUpdateSchema = z.object({
  name: z.string().trim().min(2, "nameMin"),
  email: z.email("emailInvalid"),
  password: z
    .string()
    .min(6, "passwordMin")
    .optional(),
  phone: z.preprocess(
    (value) =>
      typeof value === "string" && value.trim() === "" ? null : value,
    z.string().trim().nullable(),
  ),
  is_active: z.boolean(),
});
export type StaffUpdateType = z.infer<typeof StaffUpdateSchema>;
