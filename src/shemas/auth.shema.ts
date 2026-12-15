import { z } from "zod";

import { UserAttributes } from "@models/user.model.js";

export interface SignUpAttributes extends Omit<
  UserAttributes,
  "id" | "createdAt" | "updatedAt"
> {
  confirmPassword: string;
}

export const AuthSignUpShema = z
  .object({
    email: z
        .email("Please enter a valid email address"),

    username: z
      .string()
      .min(3, "Username must be at least 3 characters long")
        .regex(
            /^[a-z0-9_]+(?:\.[a-z0-9_]+)*\.?$/,
            "Use lowercase letters, numbers, _, or single dots (no leading or double dots)\""
        )
      .max(50, "Username must be at least 50 characters long"),

      firstName: z
          .string()
          .trim()
          .min(1, "First name is required")
          .max(20, "First name must be at least 20 characters long"),

      lastName: z
          .string()
          .trim()
          .min(1, "Last name is required")
          .max(20, "Last name must be at least 20 characters long"),

    password: z
      .string()
      .trim()
      .min(8, "Password must be at least 8 characters long")
        .max(50, "Password must be at least 50 characters long")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[0-9]/, "Password must contain at least one number"),

    confirmPassword: z
        .string()
        .min(1, "Confirm password is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  }) satisfies z.ZodType<SignUpAttributes>;

export type SignUpInput = z.infer<typeof AuthSignUpShema>;
export type SignUpInputErrors = Partial<
  Record<keyof SignUpInput, string[] | undefined>
>;
