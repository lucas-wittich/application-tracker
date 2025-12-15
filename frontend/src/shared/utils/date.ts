export function formatISODate(isoDate: string | null | undefined): string {
    if (!isoDate) return "—";
    return isoDate; // YYYY-MM-DD
}

export function formatISODateTime(iso: string | null | undefined): string {
    if (!iso) return "—";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleString();
}
