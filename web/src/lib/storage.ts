import localforage from 'localforage'
import type { Character, MetaNote } from './types'

const CHAR_STORE = localforage.createInstance({ name: 'strikeops', storeName: 'characters' })
const META_STORE = localforage.createInstance({ name: 'strikeops', storeName: 'meta' })

// Get the current user's roster key
function getUserRosterKey(username: string = 'JDOMINION7'): string {
  return `roster:${username.toLowerCase()}`
}

export async function getCharacters(username: string = 'JDOMINION7'): Promise<Character[]> {
  try {
    const rosterKey = getUserRosterKey(username)
    const data = await CHAR_STORE.getItem<Character[]>(rosterKey)
    console.log(`Retrieved characters for ${username}:`, data)
    return data ?? []
  } catch (error) {
    console.error(`Error getting characters for ${username}:`, error)
    return []
  }
}

export async function setCharacters(chars: Character[], username: string = 'JDOMINION7'): Promise<void> {
  const rosterKey = getUserRosterKey(username)
  await CHAR_STORE.setItem(rosterKey, chars)
}

export async function upsertCharacters(
  incoming: Character[], 
  username: string = 'JDOMINION7'
): Promise<{ added: number; updated: number }> {
  const existing = await getCharacters(username)
  const byId = new Map(existing.map(c => [c.id, c]))

  let added = 0
  let updated = 0

  for (const inc of incoming) {
    const existingChar = byId.get(inc.id)
    if (!existingChar) {
      byId.set(inc.id, inc)
      added++
      continue
    }
    // Update existing character with new data
    byId.set(inc.id, { ...existingChar, ...inc, updatedAt: new Date().toISOString() })
    updated++
  }

  const merged = Array.from(byId.values())
  await setCharacters(merged as Character[])
  return { added, updated }
}

// Meta Notes
export async function getMetaNotes(): Promise<MetaNote[]> {
  const notes = await META_STORE.getItem<MetaNote[]>('notes')
  return notes ?? []
}

export async function addMetaNote(note: Omit<MetaNote, 'id' | 'createdAt'>): Promise<MetaNote> {
  const notes = await getMetaNotes()
  const newNote: MetaNote = {
    ...note,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  }
  await META_STORE.setItem('notes', [...notes, newNote])
  return newNote
}
