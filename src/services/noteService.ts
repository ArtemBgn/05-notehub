import axios from "axios";
import type { Note, NoteCreate } from "../types/note";

interface FetchNotesParams {
  notes: Note[];
  totalPages: number;
}

const noteInstans = axios.create({
  baseURL: "https://notehub-public.goit.study/api",
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_NOTEHUB_TOKEN}`,
  },
});

export const fetchNotes = async (
  userQuery: string = "",
  userPage: number = 1,
): Promise<FetchNotesParams> => {
  const { data } = await noteInstans.get<FetchNotesParams>("/notes", {
    params: {
      search: userQuery,
      page: userPage,
      perPage: 12,
    },
  });
  return data;
};

export const createNote = async (note: NoteCreate): Promise<Note> => {
  const { data } = await noteInstans.post<Note>("/notes", note);
  /*{params: {note}}*/
  return data;
};

export const deleteNote = async (id: string): Promise<Note> => {
  const { data } = await noteInstans.delete<Note>(`/notes/${id}`);
  return data;
};
