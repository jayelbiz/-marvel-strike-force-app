import Papa from 'papaparse'
import type { ParseResult } from 'papaparse'
import type { Character, IsoLoadout } from './types'

export interface CsvRow {
  'Hero ID'?: string
  Name: string
  Health?: string | number
  Damage?: string | number
  Armor?: string | number
  Focus?: string | number
  Resistance?: string | number
  'ISO-8'?: string
  'ISO-8 Class'?: string
  Power?: string | number
  // MSF.gg specific fields
  'Gear Tier'?: string | number
  Level?: string | number
  Stars?: string | number
  'Red Stars'?: string | number
  Speed?: string | number
  // Backward compatibility
  Owned?: string | boolean
  GearTier?: string | number
  RedStars?: string | number
  ISO?: string
}

function toBool(val: unknown): boolean {
  if (typeof val === 'boolean') return val
  if (typeof val === 'number') return val !== 0
  if (typeof val === 'string') {
    const v = val.trim().toLowerCase()
    return v === 'true' || v === '1' || v === 'yes' || v === 'y'
  }
  return false
}

function toNum(val: unknown): number {
  if (typeof val === 'number') return val
  if (typeof val === 'string') return Number(val.replace(/[, ]+/g, '')) || 0
  return 0
}

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')
}

function normalizeISO(roleGuess: string | undefined, iso?: string | null): IsoLoadout | undefined {
  if (!iso && !roleGuess) return undefined
  const cls = (iso || '').toString().trim()
  if (!cls) return undefined
  const canonical =
    cls[0].toUpperCase() + cls.slice(1).toLowerCase() // Striker, Raider, etc.
  return { class: canonical as IsoLoadout['class'], updatedAt: new Date().toISOString() }
}

export async function parseCsv(file: File): Promise<CsvRow[]> {
  return new Promise((resolve) => {
    Papa.parse<CsvRow>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (res: ParseResult<CsvRow>) => resolve(res.data || []),
    });
  });
}

export function rowsToCharacters(rows: CsvRow[]): Character[] {
  if (!rows || !rows.length) return [];
  
  // Get the first row to determine the format
  const firstRow = rows[0];
  
  // Check if this is a MSF.gg format (based on the screenshot)
  const isMsfGgFormat = 'Power' in firstRow && 'Level' in firstRow && 'Gear Tier' in firstRow;
  
  return rows
    .filter((row) => {
      // Skip rows without a name or with empty names
      if (!row.Name?.trim()) return false;
      // Skip header rows or summary rows
      if (row.Name === 'Name' || row.Name === 'Total' || row.Name === 'Character') return false;
      return true;
    })
    .map((row) => {
      const name = row.Name.trim();
      const slug = slugify(name);
      
      // For MSF.gg format or any imported character, mark as owned
      const owned = isMsfGgFormat || row.Owned === undefined ? true : toBool(row.Owned);
      console.log(`Character: ${name}, Owned: ${owned}, Power: ${row.Power}`);
      
      const power = toNum(row.Power || 0);
      const gearTier = toNum(row.GearTier || row['Gear Tier'] || 0);
      const level = toNum(row.Level || 0);
      const stars = toNum(row.Stars || 0);
      const redStars = toNum(row.RedStars || row['Red Stars'] || 0);
      const speed = toNum(row.Speed || 0);
      const health = toNum(row.Health || 0);
      const damage = toNum(row.Damage || 0);
      const armor = toNum(row.Armor || 0);
      const focus = toNum(row.Focus || 0);
      const resistance = toNum(row.Resistance || 0);
      
      // Handle ISO - might be in different columns or formats
      let iso = normalizeISO(undefined, row.ISO || row['ISO-8'] || row['ISO-8 Class']);
      
      // If no ISO found, try to extract from other columns
      if (!iso && 'ISO-8 Class' in row && row['ISO-8 Class']) {
        iso = normalizeISO(undefined, row['ISO-8 Class']);
      }

      const now = new Date().toISOString();
      
      return {
        id: slug,
        slug,
        name,
        owned,
        power,
        gearTier,
        level,
        stars,
        redStars,
        speed,
        health,
        damage,
        armor,
        focus,
        resistance,
        tags: [], // Initialize with empty array as required by Character interface
        iso,
        current: {
          id: `snap-${slug}-${now}`,
          characterId: slug,
          totalPower: power,
          gearTier,
          level,
          stars,
          redStars,
          speed,
          health,
          damage,
          armor,
          focus,
          resistance,
          recordedAt: now,
          updatedAt: now
        },
        updatedAt: now
      }
    })
}
export const SAMPLE_CSV = `Name,Owned,Power,GearTier,Level,Stars,RedStars,Speed,ISO\nExample Hero,TRUE,250000,12,80,7,5,120,Striker\n`
