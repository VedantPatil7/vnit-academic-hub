import type { Subject } from '@/data/schema';

export const chemicalSemester3: Subject[] = [
  {
    id: 'cml201',
    code: 'CML201',
    name: 'Process Calculations',
    type: 'DC',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'chemical',
    semesterNumber: 3,
    topics: [
      { id: 'cml201-material-balances', title: 'Material Balances Without & With Reactions', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers recycle, bypass, purge streams, and limiting reactants.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
      { id: 'cml201-energy-balances', title: 'Energy Balances & Psychrometry', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers sensible/latent heat, heat of reaction, and humidity charts.', questions: [], examTags: ['sessional-2', 'end-sem'], estimatedTime: 45 },
    ],
  },
  {
    id: 'cml203',
    code: 'CML203',
    name: 'Fluid Mechanics & Mechanical Operations',
    type: 'DC',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'chemical',
    semesterNumber: 3,
    topics: [
      { id: 'cml203-pipe-flow-pumps', title: 'Pipe Flow, Friction Factor & Pumps', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers Hagen-Poiseuille, Moody chart, NPSH, and centrifugal pumps.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
      { id: 'cml203-particulate-solids', title: 'Size Reduction, Settling & Filtration', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers Rittinger/Bond laws, Stokes settling, and cake filtration.', questions: [], examTags: ['sessional-2', 'end-sem'], estimatedTime: 45 },
    ],
  },
  {
    id: 'cml205',
    code: 'CML205',
    name: 'Chemical Engineering Thermodynamics – I',
    type: 'DC',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'chemical',
    semesterNumber: 3,
    topics: [
      { id: 'cml205-pvt-eos', title: 'PVT Behavior & Equations of State', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers virial, cubic EOS, compressibility factor, and acentric factor.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
      { id: 'cml205-second-law-cycles', title: 'Entropy, Availability & Power Cycles', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers Rankine, refrigeration cycles, and thermodynamic property relations.', questions: [], examTags: ['sessional-2', 'end-sem'], estimatedTime: 45 },
    ],
  },
];

export const chemicalSemester4: Subject[] = [
  {
    id: 'cml202',
    code: 'CML202',
    name: 'Heat Transfer Operations',
    type: 'DC',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'chemical',
    semesterNumber: 4,
    topics: [
      { id: 'cml202-conduction-convection', title: 'Conduction, Extended Surfaces & Convection', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers critical insulation radius, Nusselt correlations, and Dittus-Boelter.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
      { id: 'cml202-heat-exchangers', title: 'Heat Exchangers & Evaporators', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers LMTD, NTU-effectiveness, and multiple-effect evaporators.', questions: [], examTags: ['sessional-2', 'end-sem'], estimatedTime: 45 },
    ],
  },
  {
    id: 'cml204',
    code: 'CML204',
    name: 'Mass Transfer – I',
    type: 'DC',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'chemical',
    semesterNumber: 4,
    topics: [
      { id: 'cml204-molecular-diffusion', title: 'Molecular Diffusion & Mass Transfer Coefficients', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers Fick law, equimolar counter-diffusion, and film/penetration theory.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
      { id: 'cml204-absorption-humidification', title: 'Gas Absorption & Humidification', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers HTU/NTU, Kremser equation, and cooling towers.', questions: [], examTags: ['sessional-2', 'end-sem'], estimatedTime: 45 },
    ],
  },
];
