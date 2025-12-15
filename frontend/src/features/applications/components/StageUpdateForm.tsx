import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { STAGES } from "../stageMeta";
import { updateApplicationStage } from "../../../api/applications";
import { StageBadge } from "./StageBadge";


type Props = {
    applicationId: number;
    currentStage: string;
    onUpdated: () => void;
};

const SOURCES = ["manual", "email", "system"] as const;
type Source = (typeof SOURCES)[number];

export function StageUpdateForm({ applicationId, currentStage, onUpdated }: Props) {
    const [newStage, setNewStage] = useState<string>(currentStage);
    const [source, setSource] = useState<Source>("manual");
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const canSubmit = useMemo(() => {
        return !submitting && newStage.trim().toLowerCase() !== currentStage.trim().toLowerCase();
    }, [submitting, newStage, currentStage]);

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!canSubmit) return;

        setSubmitting(true);
        setError(null);
        try {
            await updateApplicationStage(applicationId, { new_stage: newStage, source });
            onUpdated();
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : String(err));
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form onSubmit={onSubmit} className="space-y-3">
            {error && (
                <Card className="p-3 border border-red-200">
                    <div className="text-sm text-red-700">{error}</div>
                </Card>
            )}

            <div className="grid gap-3 md:grid-cols-2">
                <div className="space-y-1">
                    <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">New stage</div>
                    <Select value={newStage} onValueChange={setNewStage}>
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {STAGES.map((s) => (
                                <SelectItem key={s} value={s}>
                                    {s}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-1">
                    <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Source</div>
                    <Select value={source} onValueChange={(v) => setSource(v as Source)}>
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {SOURCES.map((s) => (
                                <SelectItem key={s} value={s}>
                                    {s}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="flex items-center justify-between">
                <div className="text-xs text-muted-foreground">
                    Current: <StageBadge stage={currentStage} />
                </div>

                <Button type="submit" disabled={!canSubmit}>
                    {submitting ? "Updating…" : "Update stage"}
                </Button>
            </div>
        </form>
    );
}
