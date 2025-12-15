import { useState } from "react";
import { createApplication } from "../../../api/applications";
import type { ApplicationCreate } from "../../../api/types";

export function ApplicationCreateForm(props: { onCreated: () => void }) {
    const [company, setCompany] = useState("");
    const [role, setRole] = useState("");
    const [appliedDate, setAppliedDate] = useState<string>(""); // empty => omit
    const [expiresDate, setExpiresDate] = useState<string>("");
    const [url, setUrl] = useState<string>("");

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        setSubmitting(true);
        setError(null);

        const payload: ApplicationCreate = {
            company: company.trim(),
            role: role.trim(),
            applied_date: appliedDate ? appliedDate : null,
            expires_date: expiresDate ? expiresDate : null,
            url: url.trim() ? url.trim() : null,
        };

        if (!payload.company || !payload.role) {
            setError("Company and role are required.");
            setSubmitting(false);
            return;
        }

        try {
            await createApplication(payload);
            setCompany("");
            setRole("");
            setAppliedDate("");
            setExpiresDate("");
            setUrl("");
            props.onCreated();
        } catch (e: unknown) {
            setError(e instanceof Error ? e.message : String(e));
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form onSubmit={onSubmit} style={{ display: "grid", gap: 8, marginBottom: 16 }}>
            <div style={{ display: "grid", gap: 4 }}>
                <label>
                    Company
                    <input value={company} onChange={(e) => setCompany(e.target.value)} />
                </label>
                <label>
                    Role
                    <input value={role} onChange={(e) => setRole(e.target.value)} />
                </label>
            </div>

            <div style={{ display: "grid", gap: 4 }}>
                <label>
                    Applied date (optional)
                    <input type="date" value={appliedDate} onChange={(e) => setAppliedDate(e.target.value)} />
                </label>
                <label>
                    Expires date (optional)
                    <input type="date" value={expiresDate} onChange={(e) => setExpiresDate(e.target.value)} />
                </label>
                <label>
                    Posting URL (optional)
                    <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://…" />
                </label>
            </div>

            {error && <div style={{ color: "crimson" }}>{error}</div>}

            <button type="submit" disabled={submitting}>
                {submitting ? "Creating…" : "Create"}
            </button>
        </form>
    );
}
