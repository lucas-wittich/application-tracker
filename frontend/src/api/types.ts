export type ID = number;

/** ISO date-only string: YYYY-MM-DD */
export type ISODate = string;

/** ISO datetime string (used by status history created_at) */
export type ISODateTime = string;

export type Application = {
    id: ID;
    company: string;
    role: string;
    applied_date: ISODate | null;
    current_stage: string;

    url: string | null;
    expires_date: ISODate | null;
};

export type ApplicationCreate = {
    company: string;
    role: string;
    applied_date?: ISODate | null;
    url?: string | null;
    expires_date?: ISODate | null;
};


export type StageUpdate = {
    new_stage: string;
    source?: string;
};


export type Note = {
    id: number;
    application_id: number;
    content: string;
    created_at: string; // ISO datetime
};

export type NoteCreate = {
    content: string;
};

export type StatusHistory = {
    id: ID;
    application_id: ID;
    from_stage: string | null;
    to_stage: string;
    source: string;
    created_at: ISODateTime;
};
