import { z } from "zod";

import { UserAttributes } from "@models/user.model.js";

export interface SignUpAttributes extends Omit<UserAttributes, 'id' | 'createdAt' | 'updatedAt'> {
    confirmPassword: string;
}

export const AuthSignUpShema = z.object({
    email: z
        .email("Please enter a valid email address"),

    username: z
        .string('Field cannot be empty')
        .min(3, "Username must be at least 3 characters long")
        .max(50, "Username must be at least 50 characters long"),

    password: z
        .string('Field cannot be empty')
        .trim()
        .min(8, "Password must be at least 8 characters long")
        .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
        .regex(/[0-9]/, "Password must contain at least one number"),

    confirmPassword: z
        .string('Field cannot be empty'),

}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ['confirmPassword'],
}) satisfies z.ZodType<SignUpAttributes>

export type SignUpInput = z.infer<typeof AuthSignUpShema>;
export type SignUpInputErrors = Partial<Record<keyof SignUpInput, string[] | undefined>>;