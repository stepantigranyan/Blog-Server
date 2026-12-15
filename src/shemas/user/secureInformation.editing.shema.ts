import { z } from "zod";

export const PublicInformationEditingShema = z.object({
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
});

export type PublicInformationInput = z.infer<typeof PublicInformationEditingShema>;
export type PublicInformationInputErrors = Partial<
  Record<keyof PublicInformationInput, string[] | undefined>
>;
