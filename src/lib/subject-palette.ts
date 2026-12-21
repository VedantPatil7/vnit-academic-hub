import { getAllSubjects } from '@/data/curriculum';

export interface SubjectPalette {
  name: string;
  primary: string;
  secondary: string;
  primaryRgb: [number, number, number];
  secondaryRgb: [number, number, number];
}

export function hexToRgbTuple(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [59, 130, 246];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function makePalette(name: string, primary: string, secondary: string): SubjectPalette {
  return {
    name,
    primary,
    secondary,
    primaryRgb: hexToRgbTuple(primary),
    secondaryRgb: hexToRgbTuple(secondary),
  };
}

/**
 * 6 Signature Multi-Gemstone Crystal Schemes (cycling cleanly per semester)
 */
export const GEMSTONE_SCHEMES: SubjectPalette[] = [
  makePalette('Sapphire', '#3B82F6', '#06B6D4'),
  makePalette('Emerald', '#10B981', '#34D399'),
  makePalette('Amethyst', '#A855F7', '#EC4899'),
  makePalette('Amber Gold', '#F59E0B', '#F97316'),
  makePalette('Ruby Rose', '#F43F5E', '#FB7185'),
  makePalette('Arctic Topaz', '#06B6D4', '#38BDF8'),
];

export const DEFAULT_COSMIC_PALETTE: SubjectPalette = GEMSTONE_SCHEMES[0];

export const AUTO_DRIFT_PALETTES: SubjectPalette[] = GEMSTONE_SCHEMES;

export function getGemstoneByIndex(index: number): SubjectPalette {
  const safeIdx = ((index % GEMSTONE_SCHEMES.length) + GEMSTONE_SCHEMES.length) % GEMSTONE_SCHEMES.length;
  return GEMSTONE_SCHEMES[safeIdx];
}

let cachedSubjectIndexMap: Map<string, number> | null = null;

function getSubjectIndexMap(): Map<string, number> {
  if (cachedSubjectIndexMap) return cachedSubjectIndexMap;
  const map = new Map<string, number>();
  const all = getAllSubjects();
  const groupCounters = new Map<string, number>();

  for (const subj of all) {
    const groupKey = `${subj.departmentId}:${subj.semesterNumber}`;
    const idx = groupCounters.get(groupKey) ?? 0;
    map.set(subj.id.toLowerCase(), idx);
    groupCounters.set(groupKey, idx + 1);
  }

  cachedSubjectIndexMap = map;
  return map;
}

export function getSubjectPalette(
  subjectKey?: string | null,
  explicitIndex?: number
): SubjectPalette {
  if (typeof explicitIndex === 'number' && Number.isFinite(explicitIndex)) {
    return getGemstoneByIndex(explicitIndex);
  }
  if (!subjectKey) return DEFAULT_COSMIC_PALETTE;

  const normalized = subjectKey.toLowerCase().trim();
  const indexMap = getSubjectIndexMap();
  const mappedIndex = indexMap.get(normalized);
  if (mappedIndex !== undefined) {
    return getGemstoneByIndex(mappedIndex);
  }

  let hash = 0;
  for (let i = 0; i < normalized.length; i++) {
    hash = (hash * 31 + normalized.charCodeAt(i)) >>> 0;
  }
  return getGemstoneByIndex(hash);
}

export function lerpNumber(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function lerpRgbTuple(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  return [
    Math.round(lerpNumber(a[0], b[0], t)),
    Math.round(lerpNumber(a[1], b[1], t)),
    Math.round(lerpNumber(a[2], b[2], t)),
  ];
}

export function rgbTupleToHex(rgb: [number, number, number]): string {
  return (
    '#' +
    rgb
      .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0'))
      .join('')
  );
}
