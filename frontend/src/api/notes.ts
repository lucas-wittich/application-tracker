import { request } from "./http";
import type { Note, NoteCreate } from "./types";

export function listNotes(applicationId: number): Promise<Note[]> {
    return request<Note[]>(`/applications/${applicationId}/notes/`);
}

export function createNote(applicationId: number, payload: NoteCreate): Promise<Note> {
    return request<Note>(`/applications/${applicationId}/notes/`, { method: "POST", body: payload });
}
