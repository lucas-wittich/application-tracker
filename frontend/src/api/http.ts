import { env } from "../config/env";

export class ApiError extends Error {
    readonly status: number;
    readonly payload: unknown;

    constructor(message: string, status: number, payload: unknown) {
        super(message);
        this.name = "ApiError";
        this.status = status;
        this.payload = payload;
    }
}

type HttpMethod = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";

type RequestOptions = {
    method?: HttpMethod;
    body?: unknown;
    signal?: AbortSignal;
};

export async function request<T>(path: string, opts: RequestOptions = {}): Promise<T> {
    const url = `${env.API_BASE_URL}${path}`;

    const res = await fetch(url, {
        method: opts.method ?? "GET",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
        body: opts.body === undefined ? undefined : JSON.stringify(opts.body),
        signal: opts.signal,
    });

    const contentType = res.headers.get("content-type") ?? "";
    const isJson = contentType.includes("application/json");

    const payload = isJson ? await res.json().catch(() => null) : await res.text().catch(() => null);

    if (!res.ok) {
        const msg = `HTTP ${res.status} ${res.statusText} for ${path}`;
        throw new ApiError(msg, res.status, payload);
    }

    return payload as T;
}
