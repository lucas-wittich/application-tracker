import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import { ApplicationsTable } from "../components/ApplicationsTable";
import { ApplicationCreateForm } from "../components/ApplicationCreateForm";
import { useApplications } from "../hooks/useApplications";
import { useDebouncedValue } from "../../../shared/hooks/useDebouncedValue";
import { STAGES } from "../stageMeta";

export function ApplicationsListPage() {
    const [company, setCompany] = useState("");
    const [stage, setStage] = useState<string>("all");
    const [orderBy, setOrderBy] = useState<"applied_date_desc" | "applied_date_asc" | "company_asc" | "company_desc">(
        "applied_date_desc"
    );
    const [showCreate, setShowCreate] = useState(false);

    const debouncedCompany = useDebouncedValue(company, 250);

    const query = useMemo(() => ({
        company: debouncedCompany.trim() ? debouncedCompany.trim() : undefined,
        stage: stage === "all" ? undefined : stage,
        order_by: orderBy,
    }), [debouncedCompany, stage, orderBy]);

    const { data, error, loading, refresh } = useApplications(query);

    return (
        <div className="min-h-screen bg-muted/30">
            <div className="mx-auto max-w-6xl p-6 space-y-4">
                <div className="flex items-end justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold">Applications</h1>
                        <p className="text-sm text-muted-foreground">Track stages, notes, and deadlines.</p>
                    </div>

                    <div className="flex gap-2">
                        <Button variant="secondary" onClick={() => refresh()} disabled={loading}>
                            Refresh
                        </Button>
                        <Button onClick={() => setShowCreate((v) => !v)}>
                            {showCreate ? "Close" : "New application"}
                        </Button>
                    </div>
                </div>

                {showCreate && (
                    <Card className="p-4 shadow-sm">
                        <ApplicationCreateForm
                            onCreated={() => {
                                setShowCreate(false);
                                refresh();
                            }}
                        />
                    </Card>
                )}

                <Card className="p-4 space-y-3 shadow-sm">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="space-y-1">
                            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Company</div>
                            <Input
                                value={company}
                                onChange={(e) => setCompany(e.target.value)}
                                placeholder="e.g., Saab"
                            />
                        </div>

                        <div className="space-y-1">
                            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Stage</div>
                            <Select value={stage} onValueChange={setStage}>
                                <SelectTrigger><SelectValue placeholder="(all)" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">(all)</SelectItem>
                                    {STAGES.map((s) => (
                                        <SelectItem key={s} value={s}>
                                            {s}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-1">
                            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Sort</div>
                            <Select value={orderBy} onValueChange={(v) => setOrderBy(v as any)}>
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="applied_date_desc">Applied date ↓ (nulls last)</SelectItem>
                                    <SelectItem value="applied_date_asc">Applied date ↑ (nulls last)</SelectItem>
                                    <SelectItem value="company_asc">Company A→Z</SelectItem>
                                    <SelectItem value="company_desc">Company Z→A</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <Separator />

                    <div className="text-xs text-muted-foreground">
                        {loading ? "Loading…" : data ? `${data.length} result(s)` : "—"}
                    </div>
                </Card>

                {error && (
                    <Card className="p-4 border border-red-200 shadow-sm">
                        <div className="text-sm text-red-700">{error}</div>
                    </Card>
                )}

                {!loading && data && data.length === 0 && (
                    <Card className="p-10 text-center shadow-sm">
                        <div className="text-lg font-semibold">No applications yet</div>
                        <div className="text-sm text-muted-foreground mt-1">
                            Create your first application to start tracking stages and notes.
                        </div>
                        <div className="mt-4">
                            <Button onClick={() => setShowCreate(true)}>New application</Button>
                        </div>
                    </Card>
                )}

                {data && data.length > 0 && <ApplicationsTable applications={data} />}

                {loading && !data && (
                    <Card className="p-6 text-sm text-muted-foreground shadow-sm">Loading applications…</Card>
                )}
            </div>
        </div>
    );
}
