import type { Note } from "../../../api/types";

function formatDateTime(iso?: string) {
    if (!iso) return "—";
    const d = new Date(iso);
    return Number.isNaN(d.getTime()) ? iso : d.toLocaleString();
}

export function NotesList(props: { notes: Note[] }) {
    if (props.notes.length === 0) {
        return <div className="text-sm text-muted-foreground">No notes yet.</div>;
    }

    const notes = [...props.notes].sort((a, b) =>
        b.created_at.localeCompare(a.created_at)
    );

    return (
        <div className="space-y-3">
            {notes.map((n) => (
                <div key={n.id} className="rounded-xl border bg-card p-3">
                    <div className="text-xs text-muted-foreground">{formatDateTime(n.created_at)}</div>
                    <div className="mt-2 whitespace-pre-wrap text-sm">{n.content}</div>
                </div>
            ))}
        </div>
    );
}
