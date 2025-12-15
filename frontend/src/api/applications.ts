import { request } from "./http";
import type { Application, ApplicationCreate, StageUpdate } from "./types";

export function listApplications(params?: {
    company?: string;
    stage?: string;
    order_by?: "applied_date_desc" | "applied_date_asc" | "company_asc" | "company_desc";
}): Promise<Application[]> {
    const qs = new URLSearchParams();
    if (params?.company) qs.set("company", params.company);
    if (params?.stage) qs.set("stage", params.stage);
    if (params?.order_by) qs.set("order_by", params.order_by);

    const suffix = qs.toString() ? `?${qs.toString()}` : "";
    return request<Application[]>(`/applications/${suffix}`);
}

export function getApplication(id: number): Promise<Application> {
    return request<Application>(`/applications/${id}`);
}

export function createApplication(payload: ApplicationCreate): Promise<Application> {
    return request<Application>("/applications/", { method: "POST", body: payload });
}

export function updateApplicationStage(id: number, payload: StageUpdate): Promise<Application> {
    return request<Application>(`/applications/${id}/stage`, { method: "PATCH", body: payload });
}
