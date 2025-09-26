export type ID = string;
export type Slug = string; // lowercase stable id

export type GameMode = 'War' | 'Crucible' | 'Raids';
export type CharacterRole = 'Controller' | 'Blaster' | 'Brawler' | 'Support' | 'Protector';

export interface Abilities {
  basic?: number;
  special?: number;
  ultimate?: number;
  passive?: number;
}

export interface IsoLoadout {
  class: 'Striker' | 'Raider' | 'Skirmisher' | 'Healer' | 'Fortifier';
  tier?: number;
  updatedAt?: string; // ISO string
}

export interface PowerSnapshot {
  id: ID;
  characterId: ID;
  totalPower: number;
  gearTier: number;
  level: number;
  stars: number;
  redStars: number;
  speed?: number;
  recordedAt: string; // ISO time
}

export interface Character {
  id: ID;
  slug: Slug;
  name: string;
  owned: boolean;
  power: number;
  gearTier: number;
  level: number;
  stars: number;
  redStars: number;
  speed?: number;
  health?: number;
  damage?: number;
  armor?: number;
  focus?: number;
  resistance?: number;
  role?: CharacterRole;
  faction?: string;
  tags?: string[];
  current: PowerSnapshot;
  iso?: IsoLoadout;
  updatedAt: string; // ISO timestamp
}

export interface TeamMember {
  characterId: ID;
  slot: 1 | 2 | 3 | 4 | 5;
  openerOrder?: number;
  isoSuggestion?: IsoLoadout;
  rationale?: string;
}

export interface TeamRec {
  mode: GameMode;
  members: TeamMember[]; // up to 5
  synergyScore: number; // 0..1
  explanation: string;
}

export interface MetaNote {
  id: string;
  title: string;
  content: string;
  tags: string[];
  url?: string;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}
