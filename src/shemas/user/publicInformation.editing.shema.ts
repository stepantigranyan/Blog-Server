import { z } from "zod";

export const SecureInformationEditingShema = z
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

export type SecureInformationInput = z.infer<typeof SecureInformationEditingShema>;
export type SecureInformationInputErrors = Partial<
  Record<keyof SecureInformationInput, string[] | undefined>
>;
