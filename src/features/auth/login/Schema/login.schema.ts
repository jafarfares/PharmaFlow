import { z } from "zod";

export const LoginSchema = z.strictObject({
  email: z.email("emailInvalid"),
  password: z.string().min(1, "passwordRequired"),
});

export type LoginFormValues = z.infer<typeof LoginSchema>;