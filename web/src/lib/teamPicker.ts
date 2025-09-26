import type { Character, GameMode, TeamMember, TeamRec } from './types'
import { BUILT_THRESHOLD, MODE_WEIGHTS, ROLE_DEFAULT_ISO } from './config'

function isBuilt(c: Character): boolean {
  return c.current.gearTier >= BUILT_THRESHOLD.gearTier && c.current.level >= BUILT_THRESHOLD.level
}

function scoreChar(c: Character, mode: GameMode): number {
  const base = c.current.totalPower + (c.current.gearTier * 150) + (c.current.level * 50)
  const penalty = isBuilt(c) ? 1 : 0.7
  const modeW = MODE_WEIGHTS[mode] ?? 1
  return base * penalty * modeW
}

export function pickTeam(chars: Character[], mode: GameMode): TeamRec {
  const owned = chars.filter(c => c.owned)
  const withScores = owned.map(c => ({ c, score: scoreChar(c, mode) }))
  withScores.sort((a, b) => b.score - a.score)

  const top = withScores.slice(0, 5)

  // Slot bias order: [2,4,3,1,5]
  const slotBias: Array<1|2|3|4|5> = [2,4,3,1,5]
  const members: TeamMember[] = top.map((t, idx) => {
    const defaultIso = t.c.role && ROLE_DEFAULT_ISO[t.c.role] ? ROLE_DEFAULT_ISO[t.c.role] : 'Striker'
    const isoClass = t.c.iso?.class || defaultIso
    return {
      characterId: t.c.id,
      slot: slotBias[idx] ?? 3,
      openerOrder: idx + 1,
      isoSuggestion: {
        class: isoClass as 'Striker' | 'Raider' | 'Skirmisher' | 'Healer' | 'Fortifier',
        updatedAt: new Date().toISOString()
      },
      rationale: isBuilt(t.c) ? 'Meets built threshold' : 'Below built threshold; downweighted',
    }
  })

  const best = withScores[0]?.score || 1
  const avg = top.length ? top.reduce((s, t) => s + t.score, 0) / top.length : 0
  const synergyScore = Math.min(1, avg / (best * 1.1))

  return {
    mode,
    members,
    synergyScore,
    explanation: 'Greedy selection by power with gear/level weighting and threshold penalty.',
  }
}
