import type { StatusHistory } from "../../../api/types";
import { StageBadge } from "./StageBadge";

function secondsBetween(aIso: string, bIso: string): number {
    const a = new Date(aIso).getTime();
    const b = new Date(bIso).getTime();
    if (Number.isNaN(a) || Number.isNaN(b)) return 0;
    return Math.max(0, Math.floor((b - a) / 1000));
}

function formatDuration(seconds: number): string {
    const d = Math.floor(seconds / 86400);
    const h = Math.floor((seconds % 86400) / 3600);
    const m = Math.floor((seconds % 3600) / 60);

    if (d > 0) return `${d}d ${h}h`;
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m`;
}

type Segment = { stage: string; seconds: number; ongoing: boolean };

function computeSegments(histories: StatusHistory[]): Segment[] {
    const items = [...histories].sort((a, b) => a.created_at.localeCompare(b.created_at));
    if (items.length === 0) return [];

    const segs: Segment[] = [];
    for (let i = 0; i < items.length; i++) {
        const enter = items[i];
        const next = items[i + 1];
        const endIso = next ? next.created_at : new Date().toISOString();
        const seconds = secondsBetween(enter.created_at, endIso);
        segs.push({ stage: enter.to_stage, seconds, ongoing: !next });
    }
    return segs;
}

export function StageDurations(props: { histories: StatusHistory[] }) {
    const segs = computeSegments(props.histories);
    if (segs.length === 0) return <div className="text-sm text-muted-foreground">No history yet.</div>;

    return (
        <div className="space-y-2">
            {segs.map((s, idx) => (
                <div key={`${s.stage}-${idx}`} className="flex items-center justify-between rounded-xl border bg-card p-3">
                    <div className="flex items-center gap-2">
                        <StageBadge stage={s.stage} />
                        <div className="font-semibold">{formatDuration(s.seconds)}</div>
                        {s.ongoing && <div className="text-xs text-muted-foreground">(ongoing)</div>}
                    </div>
                </div>
            ))}
        </div>
    );
}
