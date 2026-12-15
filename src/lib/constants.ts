export const APP_NAME = 'VNIT Academic Hub';
export const APP_DESCRIPTION = 'Your complete academic companion for VNIT Nagpur';
export const APP_URL = 'https://vnit-hub.vercel.app';

export const VNIT_INFO = {
  name: 'Visvesvaraya National Institute of Technology',
  shortName: 'VNIT',
  location: 'Nagpur, Maharashtra, India',
  website: 'https://vnit.ac.in',
  curriculumUrl: 'https://vnit.ac.in/section/academics/curriculum/',
};

export const CURRICULUM_SCHEMES = [
  { id: '2024', name: '2024 Scheme (Latest)', year: 2024, isActive: true },
  { id: '2021', name: '2021 Scheme', year: 2021, isActive: false },
  { id: '2018', name: '2018 Scheme', year: 2018, isActive: false },
];

export const EXAM_TAGS = [
  { id: 'sessional-1', label: 'Sessional 1', color: 'bg-blue-500/10 text-blue-400' },
  { id: 'sessional-2', label: 'Sessional 2', color: 'bg-purple-500/10 text-purple-400' },
  { id: 'end-sem', label: 'End Sem', color: 'bg-red-500/10 text-red-400' },
] as const;

export const KEYBOARD_SHORTCUTS = {
  search: { key: 'k', modifier: true, label: 'Search' },
  theme: { key: 't', modifier: true, label: 'Toggle Theme' },
  theater: { key: 'f', modifier: true, label: 'Theater Mode' },
} as const;

export const PROGRESS_STORAGE_KEY = 'vnit-hub-progress';
export const THEME_STORAGE_KEY = 'vnit-hub-theme';
export const NOTES_STORAGE_KEY = 'vnit-hub-notes';
