import type { StatusHistory } from "../../../api/types";
import { formatISODateTime } from "../../../shared/utils/date";
import { StageBadge } from "./StageBadge";

export function StatusTimeline(props: { histories: StatusHistory[] }) {
    const histories = [...props.histories].sort((a, b) =>
        a.created_at.localeCompare(b.created_at)
    );

    if (histories.length === 0) return <div>No status history yet.</div>;

    const latestId = histories[histories.length - 1]?.id;

    return (
        <div style={{ display: "grid", gap: 8 }}>
            {histories.map((h) => {
                const isLatest = h.id === latestId;

                return (
                    <div
                        key={h.id}
                        style={{
                            border: isLatest ? "2px solid #111827" : "1px solid #ddd",
                            borderRadius: 10,
                            padding: 10,
                            backgroundColor: isLatest ? "#f9fafb" : "transparent",
                        }}
                    >
                        <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                            <div style={{ fontSize: 12, opacity: 0.8 }}>
                                {formatISODateTime(h.created_at)} · source: {h.source}
                            </div>
                            {isLatest && (
                                <span style={{ fontSize: 12, fontWeight: 600 }}>
                                    Latest
                                </span>
                            )}
                        </div>

                        <div style={{ marginTop: 6, display: "flex", alignItems: "center", gap: 8 }}>
                            {h.from_stage ? <StageBadge stage={h.from_stage} /> : <span>—</span>}
                            <span>→</span>
                            <StageBadge stage={h.to_stage} />
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
