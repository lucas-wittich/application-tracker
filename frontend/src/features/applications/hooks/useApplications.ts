import { useCallback, useEffect, useState } from "react";
import type { Application } from "../../../api/types";
import { listApplications } from "../../../api/applications";

export type ApplicationsQuery = {
    company?: string;
    stage?: string;
    order_by?: "applied_date_desc" | "applied_date_asc" | "company_asc" | "company_desc";
};

export function useApplications(query: ApplicationsQuery) {
    const [data, setData] = useState<Application[] | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    const refresh = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await listApplications(query);
            setData(res);
        } catch (e: unknown) {
            setError(e instanceof Error ? e.message : String(e));
            setData(null);
        } finally {
            setLoading(false);
        }
    }, [query.company, query.stage, query.order_by]);

    useEffect(() => {
        void refresh();
    }, [refresh]);

    return { data, error, loading, refresh };
}
