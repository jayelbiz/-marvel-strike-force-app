import { useMemo } from 'react'
import type { Character } from '../lib/types'

interface Props {
  characters: Character[]
}

export default function RosterTable({ characters }: Props) {
  // Debug: Log all characters passed to the component
  console.log('All characters in RosterTable:', characters);
  
  const rows = useMemo(() => {
    const owned = characters.filter(c => c.owned);
    console.log('Owned characters:', owned);
    return owned.sort((a, b) => b.power - a.power);
  }, [characters])

  return (
    <div className="overflow-x-auto border border-neutral-800 rounded">
      <table className="min-w-full text-sm">
        <thead className="bg-neutral-900 sticky top-0">
          <tr className="text-left">
            <th className="px-3 py-2 border-b border-neutral-800">Name</th>
            <th className="px-3 py-2 border-b border-neutral-800">Power</th>
            <th className="px-3 py-2 border-b border-neutral-800">GT</th>
            <th className="px-3 py-2 border-b border-neutral-800">Lvl</th>
            <th className="px-3 py-2 border-b border-neutral-800">Stars</th>
            <th className="px-3 py-2 border-b border-neutral-800">Red</th>
            <th className="px-3 py-2 border-b border-neutral-800">Speed</th>
            <th className="px-3 py-2 border-b border-neutral-800">ISO</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((c) => (
            <tr key={c.id} className="odd:bg-neutral-950/60">
              <td className="px-3 py-2 border-b border-neutral-900">{c.name}</td>
              <td className="px-3 py-2 border-b border-neutral-900">{c.power.toLocaleString()}</td>
              <td className="px-3 py-2 border-b border-neutral-900">{c.gearTier}</td>
              <td className="px-3 py-2 border-b border-neutral-900">{c.level}</td>
              <td className="px-3 py-2 border-b border-neutral-900">{c.stars}</td>
              <td className="px-3 py-2 border-b border-neutral-900">{c.redStars}</td>
              <td className="px-3 py-2 border-b border-neutral-900">{c.speed || '-'}</td>
              <td className="px-3 py-2 border-b border-neutral-900">{c.iso?.class ?? '-'}</td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td className="px-3 py-6 text-center text-neutral-400" colSpan={8}>No roster yet. Import a CSV to begin.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
