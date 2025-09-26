import { useEffect, useState } from 'react'
import { getMetaNotes, addMetaNote } from '../lib/storage'
import type { MetaNote } from '../lib/types'

export default function Meta() {
  const [notes, setNotes] = useState<MetaNote[]>([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [url, setUrl] = useState('')
  const [tags, setTags] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    loadNotes()
  }, [])

  async function loadNotes() {
    setIsLoading(true)
    try {
      const loadedNotes = await getMetaNotes()
      setNotes(loadedNotes)
    } finally {
      setIsLoading(false)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim() || !content.trim()) return

    try {
      await addMetaNote({
        title: title.trim(),
        content: content.trim(),
        url: url.trim() || undefined,
        tags: tags.split(',').map(t => t.trim()).filter(Boolean),
        updatedAt: new Date().toISOString()
      })
      setTitle('')
      setContent('')
      setUrl('')
      setTags('')
      await loadNotes()
    } catch (err) {
      console.error('Failed to save note', err)
      alert('Failed to save note. Check console for details.')
    }
  }

  const filteredNotes = notes.filter(note => 
    note.title.toLowerCase().includes(search.toLowerCase()) ||
    note.content.toLowerCase().includes(search.toLowerCase()) ||
    note.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()))
  )

  if (isLoading) {
    return <div className="p-4 text-neutral-400">Loading notes...</div>
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-2">Meta Notes</h2>
        <p className="text-neutral-300 mb-4">Add and manage strategic notes, team compositions, and meta references.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search notes..."
              className="w-full bg-neutral-900 border border-neutral-700 rounded px-3 py-2"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 text-sm">
                {filteredNotes.length} {filteredNotes.length === 1 ? 'note' : 'notes'}
              </div>
            )}
          </div>

          {filteredNotes.length === 0 ? (
            <div className="text-center py-8 text-neutral-500">
              {search ? 'No matching notes found.' : 'No notes yet. Add your first note!'}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredNotes.map((note) => (
                <div key={note.id} className="p-4 border border-neutral-800 rounded bg-neutral-950/40">
                  <div className="flex justify-between items-start">
                    <h3 className="font-medium text-lg">{note.title}</h3>
                    <div className="text-xs text-neutral-500">
                      {new Date(note.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  {note.url && (
                    <a 
                      href={note.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm text-cyan-400 hover:underline block mt-1 truncate"
                    >
                      {new URL(note.url).hostname}
                    </a>
                  )}
                  <p className="mt-2 text-neutral-300 text-sm whitespace-pre-line">
                    {note.content.length > 200 ? `${note.content.substring(0, 200)}...` : note.content}
                  </p>
                  {note.tags.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {note.tags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 text-xs bg-neutral-800/50 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border border-neutral-800 rounded p-4 h-fit sticky top-4">
          <h3 className="font-medium mb-3">Add New Note</h3>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <input
                type="text"
                placeholder="Title"
                className="w-full bg-neutral-900 border border-neutral-700 rounded px-3 py-2"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div>
              <textarea
                placeholder="Content"
                rows={4}
                className="w-full bg-neutral-900 border border-neutral-700 rounded px-3 py-2"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              />
            </div>
            <div>
              <input
                type="url"
                placeholder="URL (optional)"
                className="w-full bg-neutral-900 border border-neutral-700 rounded px-3 py-2"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="Tags (comma separated)"
                className="w-full bg-neutral-900 border border-neutral-700 rounded px-3 py-2"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={!title.trim() || !content.trim()}
              className="w-full bg-emerald-700/30 hover:bg-emerald-600/40 text-emerald-200 py-2 px-4 rounded border border-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Save Note
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
