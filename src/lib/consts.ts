export const SORT_VARIANTS = ["ASC", "DESC"] as const;

export type SORT_TYPES = (typeof SORT_VARIANTS)[number];
