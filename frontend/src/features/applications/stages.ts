export const STAGES = [
    "wishlist",
    "applied",
    "screening",
    "interview",
    "offer",
    "rejected",
] as const;

export type Stage = typeof STAGES[number];
