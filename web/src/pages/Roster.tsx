import { useEffect, useState } from 'react'
import RosterImport from '../components/RosterImport'
import RosterTable from '../components/RosterTable'
import { getCharacters } from '../lib/storage'
import type { Character } from '../lib/types'
import { Link } from 'react-router-dom'
import ApiConnect from '../components/ApiConnect'

export default function Roster() {
  const [characters, setCharacters] = useState<Character[]>([])
  const [lastImport, setLastImport] = useState<string | null>(null)

  const username = 'JDOMINION7';

  async function load() {
    console.log(`Loading characters for ${username}...`)
    const chars = await getCharacters(username)
    console.log(`Loaded ${chars.length} characters for ${username}:`, chars)
    setCharacters(chars)
  }

  useEffect(() => {
    load()
  }, [])

  return (
    <section className="grid gap-6">
      <h2 className="text-xl font-semibold">Roster</h2>
      {/* MSF API token management (inline, no popup) */}
      <ApiConnect onChanged={load} />
      <RosterImport onImported={(r) => { setLastImport(`+${r.added} added, ${r.updated} updated`); load() }} />
      {lastImport && (
        <div className="text-sm text-emerald-300">Intel Ready — {lastImport}</div>
      )}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Roster Intel</h3>
        <button onClick={load} className="px-3 py-2 bg-neutral-800 hover:bg-neutral-700 rounded border border-neutral-700">Refresh</button>
      </div>
      <RosterTable characters={characters} />
      <div className="sticky bottom-4">
        <Link to="/teams" className="inline-block px-4 py-2 rounded bg-emerald-700/30 hover:bg-emerald-600/40 border border-emerald-600 text-emerald-200 shadow-[0_0_10px_rgba(16,185,129,0.25)]">Deploy to Team Builder →</Link>
      </div>
    </section>
  )
}
