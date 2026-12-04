import { z } from 'zod';
import {PostAttributes} from "@models/post.model.js";

export interface PostValidationAttributes extends Omit<PostAttributes, 'id' | 'createdAt' | 'updatedAt' | 'slug' | 'userId'> {}

export const PostCreationShema = z.object({
    title: z
        .string()
        .min(2, 'Title must be at least 3 characters long')
        .max(100, 'Title must be 100 characters or less.'),

    description: z
        .string()
        .min(3, "Description must be at least 3 characters long")
        .max(100, "Description must be at least 50 characters long"),

    content: z
        .string()
        .min(50, "Content must be at least 8 characters long")
}) satisfies z.ZodType<PostValidationAttributes>;

export type PostValidationInput = z.infer<typeof PostCreationShema>;
export type PostValidationErrors = Partial<Record<keyof PostValidationInput, string[] | undefined>>;