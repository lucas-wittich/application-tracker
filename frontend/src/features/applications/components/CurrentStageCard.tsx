import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StageBadge } from "./StageBadge";
import { STAGE_ACCENT_CLASS, STAGE_LABELS, type Stage } from "../stageMeta";
import type { Application } from "../../../api/types";
import { formatISODate } from "../../../shared/utils/date";

function daysUntil(isoDate?: string | null): number | null {
    if (!isoDate) return null;
    const d = new Date(isoDate);
    if (Number.isNaN(d.getTime())) return null;
    const now = new Date();
    // normalize to local midnight for stable day diff
    const a = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const b = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    return Math.floor((b - a) / 86400000);
}

export function CurrentStageCard(props: { application: Application }) {
    const a = props.application;

    const stage = a.current_stage as Stage;
    const accent = STAGE_ACCENT_CLASS[stage] ?? "border-l-slate-700";
    const stageLabel = STAGE_LABELS[stage] ?? a.current_stage;

    const expiresInDays = daysUntil(a.expires_date ?? null);
    const showExpiresSoon = expiresInDays !== null && expiresInDays >= 0 && expiresInDays <= 7;

    async function copyUrl() {
        if (!a.url) return;
        try {
            await navigator.clipboard.writeText(a.url);
        } catch {
            // ignore (clipboard can fail on some browsers/permissions)
        }
    }

    return (
        <Card className={`border-l-4 ${accent} bg-card shadow-sm`}>
            <div className="p-5 space-y-3">
                {/* header row */}
                <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                        <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                            Current stage
                        </div>

                        <div className="mt-2 flex flex-wrap items-center gap-2">
                            <StageBadge stage={a.current_stage} />
                            {/* <div className="text-xl font-semibold leading-tight truncate">
                                {a.company} — {a.role}
                            </div> */}
                        </div>

                        <div className="mt-1 text-xs text-muted-foreground">
                            {showExpiresSoon && (
                                <span className="ml-2 inline-flex items-center rounded-full bg-destructive/10 px-2 py-0.5 text-destructive">
                                    Expires in {expiresInDays} day{expiresInDays === 1 ? "" : "s"}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* actions */}
                    <div className="flex shrink-0 items-center gap-2">
                        {a.url && (
                            <>
                                <Button variant="secondary" size="sm" onClick={copyUrl}>
                                    Copy link
                                </Button>
                                <Button asChild size="sm">
                                    <a href={a.url} target="_blank" rel="noreferrer">
                                        Open
                                    </a>
                                </Button>
                            </>
                        )}
                    </div>
                </div>

                {/* meta row */}
                <div className="grid gap-2 sm:grid-cols-2">
                    <div className="rounded-lg border bg-muted/30 px-3 py-2">
                        <div className="text-xs text-muted-foreground">Applied date</div>
                        <div className="text-sm font-medium">
                            {a.applied_date ? formatISODate(a.applied_date) : "— (wishlist)"}
                        </div>
                    </div>

                    <div className="rounded-lg border bg-muted/30 px-3 py-2">
                        <div className="text-xs text-muted-foreground">Expires</div>
                        <div className="text-sm font-medium">
                            {a.expires_date ? formatISODate(a.expires_date) : "—"}
                        </div>
                    </div>
                </div>

                {/* fallback URL line if no actions */}
                {!a.url && (
                    <div className="text-sm text-muted-foreground">
                        No URL
                    </div>
                )}
            </div>
        </Card>
    );
}
