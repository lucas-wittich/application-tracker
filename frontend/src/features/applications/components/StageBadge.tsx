import { Badge } from "@/components/ui/badge";
import { STAGE_BADGE_CLASS, STAGE_LABELS, type Stage } from "../stageMeta";

export function StageBadge(props: { stage: string }) {
    const stage = props.stage as Stage;

    const label = STAGE_LABELS[stage] ?? props.stage;
    const cls = STAGE_BADGE_CLASS[stage] ?? "bg-slate-700 text-white";

    return <Badge className={cls}>{label}</Badge>;
}
