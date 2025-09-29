import { Preferences } from '@capacitor/preferences';
const KEY = 'geo_notes';

export async function getNotes() {
  const { value } = await Preferences.get({ key: KEY });
  return value ? JSON.parse(value) : [];
}

export async function saveNotes(notes) {
  await Preferences.set({ key: KEY, value: JSON.stringify(notes) });
}

export async function addNote(note) {
  const notes = await getNotes();
  notes.push(note);
  await saveNotes(notes);
}