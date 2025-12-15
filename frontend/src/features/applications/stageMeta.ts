export const STAGES = ["wishlist", "applied", "screening", "interview", "offer", "rejected"] as const;
export type Stage = typeof STAGES[number];

export const STAGE_LABELS: Record<Stage, string> = {
    wishlist: "Wishlist",
    applied: "Applied",
    screening: "Screening",
    interview: "Interview",
    offer: "Offer",
    rejected: "Rejected",
};


export const STAGE_BADGE_CLASS: Record<Stage, string> = {
    wishlist: "bg-slate-500 text-white",
    applied: "bg-blue-600 text-white",
    screening: "bg-violet-600 text-white",
    interview: "bg-orange-600 text-white",
    offer: "bg-green-600 text-white",
    rejected: "bg-red-600 text-white",
};

export const STAGE_ACCENT_CLASS: Record<Stage, string> = {
    wishlist: "border-l-slate-500",
    applied: "border-l-blue-600",
    screening: "border-l-violet-600",
    interview: "border-l-orange-600",
    offer: "border-l-green-600",
    rejected: "border-l-red-600",
};

