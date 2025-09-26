import { useEffect, useMemo, useState } from 'react'
import type { Character, GameMode } from '../lib/types'
import { getCharacters } from '../lib/storage'
import { pickTeam } from '../lib/teamPicker'

export default function Teams() {
  const [mode, setMode] = useState<GameMode>('War')
  const [characters, setCharacters] = useState<Character[]>([])

  useEffect(() => {
    getCharacters().then(setCharacters)
  }, [])

  const rec = useMemo(() => pickTeam(characters, mode), [characters, mode])
  const byId = useMemo(() => new Map(characters.map(c => [c.id, c])), [characters])

  return (
    <section className="grid gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Team Builder</h2>
        <div className="flex gap-2 items-center">
          <label className="text-sm text-zinc-400">Mode</label>
          <select value={mode} onChange={(e) => setMode(e.target.value as GameMode)} className="bg-zinc-900 border border-zinc-700 rounded px-2 py-1">
            <option value="War">War</option>
            <option value="Crucible">Crucible</option>
            <option value="Raids">Raids</option>
          </select>
        </div>
      </div>

      <div className="text-sm text-zinc-300">Synergy {Math.round(rec.synergyScore * 100)}% — {rec.explanation}</div>

      <div className="grid md:grid-cols-5 gap-4">
        {rec.members.map((m) => {
          const c = byId.get(m.characterId)
          return (
            <div key={m.characterId} className="p-4 border border-zinc-800 rounded bg-zinc-950/40">
              <div className="text-xs text-zinc-400 mb-1">Slot {m.slot} • Opener {m.openerOrder}</div>
              <div className="text-base font-semibold">{c?.name ?? 'Unknown'}</div>
              <div className="text-sm text-zinc-300">
                Power {c?.current?.totalPower?.toLocaleString() ?? '-'} • GT {c?.current?.gearTier ?? '-'} • Lvl {c?.current?.level ?? '-'}
              </div>
              <div className="mt-2 text-sm">
                ISO: <span className="text-amber-300">{m.isoSuggestion?.class ?? c?.iso?.class ?? 'Striker'}</span>
              </div>
              <div className="mt-2 text-xs text-zinc-400">{m.rationale}</div>
            </div>
          )
        })}
        {rec.members.length === 0 && (
          <div className="text-zinc-400">No eligible characters. Import roster first.</div>
        )}
      </div>
    </section>
  )
}
