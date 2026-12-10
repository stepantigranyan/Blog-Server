export const SORT_VARIANTS = ['ASC', 'DESC', 'DATE_ASC', 'DATE_DESC'] as const;

export type SORT_TYPES = (typeof SORT_VARIANTS)[number];