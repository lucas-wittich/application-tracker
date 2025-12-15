import { request } from "./http";
import type { StatusHistory } from "./types";

export function listStatusHistories(applicationId: number): Promise<StatusHistory[]> {
    return request<StatusHistory[]>(`/applications/${applicationId}/status-histories`);
}
