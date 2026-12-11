import { z } from "zod";

export const UsernameEditingShema = z.object({
  username: z
    .string("Field cannot be empty")
    .min(3, "Username must be at least 3 characters long")
    .max(50, "Username must be at least 50 characters long"),
});

export type UsernameInput = z.infer<typeof UsernameEditingShema>;
export type UsernameInputErrors = Partial<
  Record<keyof UsernameInput, string[] | undefined>
>;
