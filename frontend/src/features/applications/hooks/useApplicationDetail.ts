import { useCallback, useEffect, useState } from "react";
import { getApplication } from "../../../api/applications";
import { listNotes } from "../../../api/notes";
import { listStatusHistories } from "../../../api/statusHistories";
import type { Application, Note, StatusHistory } from "../../../api/types";

type State = {
    application: Application;
    notes: Note[];
    histories: StatusHistory[];
};

export function useApplicationDetail(applicationId: number) {
    const [data, setData] = useState<State | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    const refresh = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const [application, notes, histories] = await Promise.all([
                getApplication(applicationId),
                listNotes(applicationId),
                listStatusHistories(applicationId),
            ]);
            setData({ application, notes, histories });
        } catch (e: unknown) {
            setError(e instanceof Error ? e.message : String(e));
            setData(null);
        } finally {
            setLoading(false);
        }
    }, [applicationId]);

    useEffect(() => {
        void refresh();
    }, [refresh]);

    return { data, error, loading, refresh };
}
