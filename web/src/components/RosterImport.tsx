import { useCallback, useRef, useState } from 'react'
import { parseCsv, rowsToCharacters, SAMPLE_CSV } from '../lib/csv'
import { upsertCharacters } from '../lib/storage'

interface Props {
  onImported?: (result: { added: number; updated: number }) => void
}

export default function RosterImport({ onImported }: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [drag, setDrag] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  const username = 'JDOMINION7';

  const handleFiles = useCallback(async (files: FileList | null) => {
    if (!files || !files.length) return
    const file = files[0]
    console.log(`Processing file for ${username}:`, file.name, file.size, 'bytes')
    setBusy(true)
    setMessage('Decrypting…')
    try {
      console.log('Parsing CSV...')
      const rows = await parseCsv(file)
      console.log('Parsed rows:', rows)
      const chars = rowsToCharacters(rows)
      console.log('Converted to characters:', chars)
      const res = await upsertCharacters(chars, username)
      console.log(`Upsert result for ${username}:`, res)
      setMessage(`Intel Ready — +${res.added} added, ${res.updated} updated for ${username}`)
      onImported?.(res)
    } catch (e) {
      console.error('Error processing file:', e)
      setMessage('Import failed. Check CSV format.')
    } finally {
      setBusy(false)
    }
  }, [onImported])

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDrag(false)
    handleFiles(e.dataTransfer.files)
  }

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files)
    e.currentTarget.value = ''
  }

  const sampleHref = 'data:text/csv;charset=utf-8,' + encodeURIComponent(SAMPLE_CSV)

  return (
    <div>
      <div
        onDragEnter={(e) => { e.preventDefault(); setDrag(true) }}
        onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
        onDragLeave={(e) => { e.preventDefault(); setDrag(false) }}
        onDrop={onDrop}
        className={[
          'rounded border-2 border-dashed p-8 text-center transition',
          drag ? 'border-amber-400 bg-amber-400/5' : 'border-neutral-700 bg-neutral-900'
        ].join(' ')}
      >
        <p className="text-neutral-300 mb-2">Upload Case File (CSV)</p>
        <button
          className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 rounded border border-neutral-700"
          onClick={() => inputRef.current?.click()}
          disabled={busy}
        >{busy ? 'Decrypting…' : 'Choose File'}</button>
        <input ref={inputRef} type="file" accept=".csv" className="hidden" onChange={onChange} />
        {message && <p className="mt-3 text-sm text-amber-300">{message}</p>}
        <div className="mt-3 text-sm">
          <a className="text-emerald-300 hover:underline" href={sampleHref} download="sample-roster.csv">Sample CSV</a>
        </div>
      </div>
    </div>
  )
}
