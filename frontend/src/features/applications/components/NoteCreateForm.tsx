import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { createNote } from "../../../api/notes";

export function NoteCreateForm(props: { applicationId: number; onCreated: () => void }) {
    const [content, setContent] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const canSubmit = content.trim().length > 0 && !submitting;

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!canSubmit) return;

        setSubmitting(true);
        setError(null);
        try {
            await createNote(props.applicationId, { content: content.trim() });
            setContent("");
            props.onCreated();
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : String(err));
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form onSubmit={onSubmit} className="space-y-3">
            {error && <div className="text-sm text-red-700">{error}</div>}

            <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Add a note…"
                rows={4}
            />

            <div className="flex justify-end">
                <Button type="submit" disabled={!canSubmit}>
                    {submitting ? "Adding…" : "Add note"}
                </Button>
            </div>
        </form>
    );
}
