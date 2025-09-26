import type { GameMode, IsoLoadout, CharacterRole } from './types'

export const MODE_WEIGHTS: Record<GameMode, number> = {
  War: 1.0,
  Crucible: 0.9,
  Raids: 0.8,
}

export const BUILT_THRESHOLD = {
  gearTier: 10,
  level: 70,
}

export const ROLE_DEFAULT_ISO: Record<CharacterRole, IsoLoadout['class']> = {
  Controller: 'Skirmisher',
  Blaster: 'Raider',
  Brawler: 'Striker',
  Support: 'Healer',
  Protector: 'Fortifier',
}
