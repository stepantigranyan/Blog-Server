import { z } from "zod";

export const PasswordEditingShema = z
  .object({
    currentPassword: z
        .string()
        .min(1, "Field cannot be empty"),

    newPassword: z
      .string()
      .min(1, "Field cannot be empty")
      .trim()
      .min(8, "Password must be at least 8 characters long")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[0-9]/, "Password must contain at least one number"),

    confirmPassword: z
        .string()
        .min(1, "Field cannot be empty"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type PasswordInput = z.infer<typeof PasswordEditingShema>;
export type PasswordInputErrors = Partial<
  Record<keyof PasswordInput, string[] | undefined>
>;
