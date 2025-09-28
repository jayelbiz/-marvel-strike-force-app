import { useEffect, useMemo, useState } from 'react'

/**
 * ApiConnect
 * Lightweight, inline UI to manage the MSF API auth token.
 * - Stores token in localStorage under key "msf_auth_token"
 * - Shows current saved status and lets user update/remove
 */
export default function ApiConnect({ onChanged }: { onChanged?: () => void }) {
  const STORAGE_KEY = 'msf_auth_token'
  const [token, setToken] = useState('')
  const [savedToken, setSavedToken] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    const t = localStorage.getItem(STORAGE_KEY)
    setSavedToken(t)
  }, [])

  const masked = useMemo(() => {
    if (!savedToken) return ''
    const len = savedToken.length
    if (len <= 8) return '••••'
    return '••••••••' + savedToken.slice(-6)
  }, [savedToken])

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (!token.trim()) {
      setMessage('Please paste a valid token.')
      return
    }
    localStorage.setItem(STORAGE_KEY, token.trim())
    setSavedToken(token.trim())
    setToken('')
    setMessage('Token saved. You can now use API-powered features.')
    onChanged?.()
  }

  function handleRemove() {
    localStorage.removeItem(STORAGE_KEY)
    setSavedToken(null)
    setMessage('Token removed.')
    onChanged?.()
  }

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold">MSF API Connection</h3>
          <p className="text-sm text-gray-300 mt-1">
            Paste your MSF auth token to enable live roster fetching. You can still import CSV without it.
          </p>
        </div>
        {savedToken && (
          <span className="text-xs text-emerald-300 bg-emerald-700/20 border border-emerald-600 px-2 py-1 rounded">
            Connected
          </span>
        )}
      </div>

      {message && (
        <div className="mt-3 text-sm text-emerald-300">{message}</div>
      )}

      <div className="mt-4 grid gap-3">
        {savedToken ? (
          <div className="flex items-center justify-between bg-gray-900 border border-gray-700 rounded p-3">
            <div className="text-sm text-gray-300">
              Saved token: <span className="font-mono">{masked}</span>
            </div>
            <button
              onClick={handleRemove}
              className="px-3 py-1.5 rounded bg-red-700/40 hover:bg-red-700/50 border border-red-600 text-red-100 text-sm"
            >
              Remove
            </button>
          </div>
        ) : (
          <form onSubmit={handleSave} className="grid gap-3">
            <textarea
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Paste your MSF auth token here"
              className="w-full min-h-20 px-3 py-2 bg-gray-900 border border-gray-700 rounded text-sm font-mono"
            />
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-400">
                Find it in your browser DevTools → Application → Local Storage → msf_auth
              </p>
              <button
                type="submit"
                className="px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-700 text-white text-sm"
              >
                Save Token
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
