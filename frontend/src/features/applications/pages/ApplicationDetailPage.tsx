import { Link, useParams } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import { useApplicationDetail } from "../hooks/useApplicationDetail";
import { CurrentStageCard } from "../components/CurrentStageCard";
import { StageUpdateForm } from "../components/StageUpdateForm";
import { StatusTimelineVisual } from "../components/StatusTimelineVisual";
import { StageDurations } from "../components/StageDurations";
import { NoteCreateForm } from "../components/NoteCreateForm";
import { NotesList } from "../components/NotesList";

export function ApplicationDetailPage() {
    const { id } = useParams<{ id: string }>();
    const applicationId = Number(id);

    if (!id || Number.isNaN(applicationId)) {
        return (
            <div className="mx-auto max-w-6xl p-6 space-y-3">
                <Link className="text-sm underline underline-offset-4" to="/">
                    ← Back
                </Link>
                <Card className="p-4 border border-red-200 shadow-sm">
                    <div className="text-sm text-red-700">Invalid application id.</div>
                </Card>
            </div>
        );
    }

    const { data, error, loading, refresh } = useApplicationDetail(applicationId);

    return (
        <div className="min-h-screen bg-muted/30">
            <div className="mx-auto max-w-6xl p-6 space-y-4">
                <div className="flex items-end justify-between gap-4">
                    <div className="space-y-1">
                        <Link className="text-sm underline underline-offset-4" to="/">
                            ← Back
                        </Link>

                        <div className="text-2xl font-bold">
                            {data ? `${data.application.company} — ${data.application.role}` : "Application"}
                        </div>

                        <div className="text-sm text-muted-foreground">
                            {data ? `ID: ${data.application.id}` : ""}
                        </div>
                    </div>
                </div>

                {loading && (
                    <Card className="p-6 text-sm text-muted-foreground shadow-sm">
                        Loading application…
                    </Card>
                )}

                {error && (
                    <Card className="p-4 border border-red-200 shadow-sm">
                        <div className="text-sm text-red-700">{error}</div>
                    </Card>
                )}

                {data && (
                    <div className="grid gap-4 lg:grid-cols-3">
                        {/* Left: stage + history */}
                        <div className="lg:col-span-2 space-y-4">
                            <CurrentStageCard application={data.application} />

                            <Card className="p-4 shadow-sm">
                                <div className="text-sm font-semibold">Update stage</div>
                                <div className="mt-3">
                                    <StageUpdateForm
                                        applicationId={applicationId}
                                        currentStage={data.application.current_stage}
                                        onUpdated={refresh}
                                    />
                                </div>
                            </Card>

                            <Card className="p-4 shadow-sm">
                                <div className="text-sm font-semibold">Status history</div>
                                <div className="mt-3 grid gap-6 lg:grid-cols-2">
                                    <div>
                                        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                            Timeline
                                        </div>
                                        <StatusTimelineVisual histories={data.histories} />
                                    </div>

                                    <div>
                                        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                            Time spent per stage
                                        </div>
                                        <StageDurations histories={data.histories} />
                                    </div>
                                </div>
                            </Card>
                        </div>

                        {/* Right: notes */}
                        <div className="space-y-4">
                            <Card className="p-4 shadow-sm">
                                <div className="text-sm font-semibold">Notes</div>
                                <div className="mt-3">
                                    <NoteCreateForm applicationId={applicationId} onCreated={refresh} />
                                </div>

                                <Separator className="my-4" />

                                <NotesList notes={data.notes} />
                            </Card>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
