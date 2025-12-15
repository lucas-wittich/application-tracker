import type { StatusHistory } from "../../../api/types";
import { StageBadge } from "./StageBadge";

function formatDateTime(iso: string) {
    const d = new Date(iso);
    return Number.isNaN(d.getTime()) ? iso : d.toLocaleString();
}

export function StatusTimelineVisual(props: { histories: StatusHistory[] }) {
    const items = [...props.histories].sort((a, b) => b.created_at.localeCompare(a.created_at));
    if (items.length === 0) return <div className="text-sm text-muted-foreground">No status history yet.</div>;

    const latestId = items[0].id;

    return (
        <div className="relative pl-6 space-y-4">
            {/* vertical line */}
            <div className="absolute left-2.5 top-2 bottom-2 w-px bg-border" />

            {items.map((h) => {
                const isLatest = h.id === latestId;

                return (
                    <div key={h.id} className="relative">
                        {/* node */}
                        <div
                            className={[
                                "absolute left-1 top-2 h-3 w-3 rounded-full border-2",
                                isLatest ? "bg-foreground border-foreground" : "bg-background border-foreground",
                            ].join(" ")}
                        />

                        {/* card */}
                        <div className={["rounded-xl border bg-card p-4 shadow-sm", isLatest ? "border-foreground" : ""].join(" ")}>
                            <div className="flex justify-between gap-4 text-xs text-muted-foreground">
                                <div>{formatDateTime(h.created_at)} · source: {h.source}</div>
                                {isLatest && <div className="font-semibold text-foreground">Latest</div>}
                            </div>

                            <div className="mt-3 flex items-center gap-2">
                                {h.from_stage ? <StageBadge stage={h.from_stage} /> : <span className="text-sm">—</span>}
                                <span className="text-sm">→</span>
                                <StageBadge stage={h.to_stage} />
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
