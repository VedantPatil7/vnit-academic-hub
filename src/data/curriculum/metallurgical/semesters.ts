import type { Subject } from '@/data/schema';

export const mmeSemester3: Subject[] = [
  {
    id: 'mml201',
    code: 'MML201',
    name: 'Physical Metallurgy',
    type: 'DC',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'metallurgical',
    semesterNumber: 3,
    topics: [
      { id: 'mml201-crystal-defects', title: 'Crystal Structures, Imperfections & Dislocations', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers Miller indices, edge/screw dislocations, and Schmid law.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
      { id: 'mml201-phase-diagrams', title: 'Binary Phase Diagrams & Lever Rule', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers eutectic, peritectic, eutectoid systems, and Fe-Fe3C diagram.', questions: [], examTags: ['sessional-2', 'end-sem'], estimatedTime: 45 },
    ],
  },
  {
    id: 'mml203',
    code: 'MML203',
    name: 'Metallurgical Thermodynamics & Kinetics',
    type: 'DC',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'metallurgical',
    semesterNumber: 3,
    topics: [
      { id: 'mml203-ellingham-diagrams', title: 'Free Energy, Activity & Ellingham Diagrams', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers Gibb-Duhem equation, Sievert law, and oxide stability.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
      { id: 'mml203-diffusion-kinetics', title: 'Solid-State Diffusion & Phase Transformations', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers Kirkendall effect, nucleation-growth, and TTT/CCT diagrams.', questions: [], examTags: ['sessional-2', 'end-sem'], estimatedTime: 45 },
    ],
  },
];

export const mmeSemester4: Subject[] = [
  {
    id: 'mml202',
    code: 'MML202',
    name: 'Mechanical Metallurgy',
    type: 'DC',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'metallurgical',
    semesterNumber: 4,
    topics: [
      { id: 'mml202-strengthening-mechanisms', title: 'Plastic Deformation & Strengthening Mechanisms', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers Hall-Petch relation, work hardening, and precipitation hardening.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
      { id: 'mml202-fracture-fatigue-creep', title: 'Fracture Mechanics, Fatigue & Creep', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers Griffith theory, S-N curves, and creep deformation maps.', questions: [], examTags: ['sessional-2', 'end-sem'], estimatedTime: 45 },
    ],
  },
  {
    id: 'mml204',
    code: 'MML204',
    name: 'Extractive Metallurgy & Iron Making',
    type: 'DC',
    ltp: [3, 0, 0],
    credits: 3,
    departmentId: 'metallurgical',
    semesterNumber: 4,
    topics: [
      { id: 'mml204-blast-furnace', title: 'Blast Furnace Ironmaking & Burden Calculations', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers sintering, pelletizing, and blast furnace reaction zones.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
      { id: 'mml204-hydrometallurgy', title: 'Pyro, Hydro & Electrometallurgy', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers leaching, solvent extraction, and electrowinning.', questions: [], examTags: ['sessional-2', 'end-sem'], estimatedTime: 45 },
    ],
  },
];
