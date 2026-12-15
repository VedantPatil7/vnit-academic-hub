import type { Subject } from '@/data/schema';

export const miningSemester3: Subject[] = [
  {
    id: 'mnl201',
    code: 'MNL201',
    name: 'Development of Mineral Deposits',
    type: 'DC',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'mining',
    semesterNumber: 3,
    topics: [
      { id: 'mnl201-shaft-sinking-drifting', title: 'Shaft Sinking, Drifting & Tunneling', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers mine access methods, freezing/cementation shaft sinking, and TBM.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
      { id: 'mnl201-drilling-blasting', title: 'Rock Drilling & Commercial Blasting', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers ANFO, emulsion explosives, delay detonators, and blast design.', questions: [], examTags: ['sessional-2', 'end-sem'], estimatedTime: 45 },
    ],
  },
  {
    id: 'mnl203',
    code: 'MNL203',
    name: 'Mine Surveying – I',
    type: 'DC',
    ltp: [3, 0, 2],
    credits: 4,
    departmentId: 'mining',
    semesterNumber: 3,
    topics: [
      { id: 'mnl203-theodolite-traversing', title: 'Theodolite Traversing & Underground Correlation', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers Weisbach triangle, gyrotheodolite, and surface-underground correlation.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
      { id: 'mnl203-subsidence-monitoring', title: 'Subsidence & Mine Plan Preparation', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers dip-strike problems, borehole correlation, and statutory plans.', questions: [], examTags: ['sessional-2', 'end-sem'], estimatedTime: 45 },
    ],
  },
];

export const miningSemester4: Subject[] = [
  {
    id: 'mnl202',
    code: 'MNL202',
    name: 'Rock Mechanics',
    type: 'DC',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'mining',
    semesterNumber: 4,
    topics: [
      { id: 'mnl202-rock-properties-failure', title: 'Physico-Mechanical Properties & Failure Criteria', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers Mohr-Coulomb, Hoek-Brown criteria, RQD, and RMR/Q-system.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
      { id: 'mnl202-pillar-slope-stability', title: 'Pillar Design & Slope Stability', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers tributary area theory, roof bolting, and open-pit slope failure.', questions: [], examTags: ['sessional-2', 'end-sem'], estimatedTime: 45 },
    ],
  },
  {
    id: 'mnl204',
    code: 'MNL204',
    name: 'Mine Ventilation & Environmental Engineering',
    type: 'DC',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'mining',
    semesterNumber: 4,
    topics: [
      { id: 'mnl204-airflow-networks', title: 'Airflow Resistance & Ventilation Networks', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers Atkinson equation, Hardy Cross network analysis, and mine fans.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
      { id: 'mnl204-mine-gases-fires', title: 'Mine Gases, Spontaneous Heating & Dust Control', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers methane drainage, Graham ratio, and respirable dust standards.', questions: [], examTags: ['sessional-2', 'end-sem'], estimatedTime: 45 },
    ],
  },
];
