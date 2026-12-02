import { ZodError } from "zod";

export const formatFieldErrors = (error: ZodError): Record<string, string> =>  {
    const errors: Record<string, string> = {};

    for (const issue of error.issues) {
        const field = issue.path[0] ? String(issue.path[0]) : "form";
        if (!errors[field]) {
            errors[field] = issue.message;
        }
    }

    return errors;
}