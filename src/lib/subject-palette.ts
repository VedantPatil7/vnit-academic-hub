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
  if (Number.isNaN(num)) return [99, 102, 241];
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

export const DEFAULT_COSMIC_PALETTE: SubjectPalette = makePalette(
  'Cosmic Aurora',
  '#6366f1',
  '#06b6d4'
);

export const AUTO_DRIFT_PALETTES: SubjectPalette[] = [
  makePalette('Cosmic Indigo', '#6366f1', '#06b6d4'),
  makePalette('Nebula Violet', '#a855f7', '#ec4899'),
  makePalette('Solar Flare', '#f59e0b', '#ef4444'),
  makePalette('Emerald Borealis', '#10b981', '#06b6d4'),
  makePalette('Cobalt Pulse', '#3b82f6', '#8b5cf6'),
];

const SUBJECT_PALETTES: Record<string, SubjectPalette> = {
  // 1st Year Common
  mal101: makePalette('Calculus Indigo', '#6366f1', '#38bdf8'),
  phl101: makePalette('Quantum Cyan', '#06b6d4', '#3b82f6'),
  aml151: makePalette('Mechanics Amber', '#f59e0b', '#ef4444'),
  mel101: makePalette('Drafting Teal', '#14b8a6', '#22c55e'),
  hul101: makePalette('Rhetoric Rose', '#f43f5e', '#fb923c'),
  mal102: makePalette('Linear Violet', '#8b5cf6', '#06b6d4'),
  chl101: makePalette('Molecular Emerald', '#10b981', '#84cc16'),
  csl101: makePalette('C Syntax Electric', '#3b82f6', '#a855f7'),
  eel101: makePalette('Voltage Gold', '#eab308', '#f97316'),
  hul102: makePalette('Civic Magenta', '#d946ef', '#8b5cf6'),

  // CSE Core
  'cse-csl202': makePalette('Discrete Sapphire', '#3b82f6', '#06b6d4'),
  'cse-csl213': makePalette('Structures Neon', '#6366f1', '#a855f7'),
  'cse-csl222': makePalette('Silicon Coral', '#f97316', '#f43f5e'),
  'cse-mal208': makePalette('Stochastic Mint', '#10b981', '#38bdf8'),
  'cse-csl214': makePalette('Graph Aurora', '#8b5cf6', '#ec4899'),
  'cse-csl204': makePalette('Paradigm Teal', '#14b8a6', '#6366f1'),
  'cse-mal206': makePalette('Eigen Crimson', '#ef4444', '#a855f7'),
  'cse-csl307': makePalette('Automata Plasma', '#a855f7', '#06b6d4'),
  'cse-csl321': makePalette('Algorithmic Gold', '#f59e0b', '#ec4899'),
  'cse-csl309': makePalette('Kernel Cyan', '#06b6d4', '#10b981'),
  'cse-csl317': makePalette('Packet Sky', '#0ea5e9', '#6366f1'),
  'cse-csl315': makePalette('Relational Emerald', '#22c55e', '#14b8a6'),
  'cse-csl308': makePalette('Architecture Rose', '#ec4899', '#f59e0b'),
  'cse-csl316': makePalette('Compiler Violet', '#7c3aed', '#06b6d4'),
  csd401: makePalette('Capstone Indigo', '#6366f1', '#22c55e'),
  csl412: makePalette('Heuristic Magenta', '#d946ef', '#38bdf8'),
  csl451: makePalette('Embedded Amber', '#f59e0b', '#14b8a6'),
  csd402: makePalette('Thesis Supernova', '#8b5cf6', '#10b981'),
  csl409: makePalette('Consensus Cyan', '#06b6d4', '#6366f1'),
  csl502: makePalette('Neural Flare', '#ec4899', '#8b5cf6'),
};

const FALLBACK_PAIRS: Array<[string, string]> = [
  ['#6366f1', '#06b6d4'],
  ['#a855f7', '#ec4899'],
  ['#06b6d4', '#10b981'],
  ['#f59e0b', '#ef4444'],
  ['#3b82f6', '#8b5cf6'],
  ['#14b8a6', '#22c55e'],
  ['#ec4899', '#f59e0b'],
  ['#8b5cf6', '#38bdf8'],
];

export function getSubjectPalette(subjectKey?: string | null): SubjectPalette {
  if (!subjectKey) return DEFAULT_COSMIC_PALETTE;
  const normalized = subjectKey.toLowerCase().trim();
  if (SUBJECT_PALETTES[normalized]) {
    return SUBJECT_PALETTES[normalized];
  }

  let hash = 0;
  for (let i = 0; i < normalized.length; i++) {
    hash = (hash * 31 + normalized.charCodeAt(i)) >>> 0;
  }
  const pair = FALLBACK_PAIRS[hash % FALLBACK_PAIRS.length];
  return makePalette(subjectKey.toUpperCase(), pair[0], pair[1]);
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
