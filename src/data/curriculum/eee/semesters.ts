import type { Subject } from '@/data/schema';

export const eeeSemester3: Subject[] = [
  {
    id: 'eel201',
    code: 'EEL201',
    name: 'Network Analysis & Synthesis',
    type: 'DC',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'eee',
    semesterNumber: 3,
    topics: [
      { id: 'eel201-graph-theorems', title: 'Network Topology & Graph Theory', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers incidence matrices, tie-set, cut-set, and network theorems.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
      { id: 'eel201-laplace-transients', title: 'Transient Analysis via Laplace Transforms', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers RL, RC, RLC transients and initial/final value theorems.', questions: [], examTags: ['sessional-2', 'end-sem'], estimatedTime: 45 },
      { id: 'eel201-two-port-synthesis', title: 'Two-Port Networks & Passive Synthesis', order: 3, videos: [], lectureNotes: 'Content coming soon. Covers Z, Y, ABCD, h parameters and Foster/Cauer forms.', questions: [], examTags: ['end-sem'], estimatedTime: 45 },
    ],
  },
  {
    id: 'eel203',
    code: 'EEL203',
    name: 'Electrical Machines – I',
    type: 'DC',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'eee',
    semesterNumber: 3,
    topics: [
      { id: 'eel203-electromechanical-conversion', title: 'Electromechanical Energy Conversion', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers magnetic circuits, co-energy, and torque production.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
      { id: 'eel203-dc-machines', title: 'DC Generators & Motors', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers armature reaction, commutation, and speed control of DC motors.', questions: [], examTags: ['sessional-2', 'end-sem'], estimatedTime: 45 },
      { id: 'eel203-transformers', title: 'Single & Three-Phase Transformers', order: 3, videos: [], lectureNotes: 'Content coming soon. Covers phasor groups, parallel operation, and autotransformers.', questions: [], examTags: ['end-sem'], estimatedTime: 45 },
    ],
  },
  {
    id: 'eel205',
    code: 'EEL205',
    name: 'Electromagnetic Fields',
    type: 'DC',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'eee',
    semesterNumber: 3,
    topics: [
      { id: 'eel205-electrostatics', title: 'Electrostatics & Gauss Law', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers vector calculus, Poisson/Laplace equations, and capacitance.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
      { id: 'eel205-magnetostatics', title: 'Magnetostatics & Ampere Law', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers Biot-Savart law, magnetic vector potential, and inductance.', questions: [], examTags: ['sessional-2', 'end-sem'], estimatedTime: 45 },
      { id: 'eel205-maxwell-equations', title: 'Maxwell Equations & EM Waves', order: 3, videos: [], lectureNotes: 'Content coming soon. Covers displacement current, Poynting theorem, and wave propagation.', questions: [], examTags: ['end-sem'], estimatedTime: 45 },
    ],
  },
];

export const eeeSemester4: Subject[] = [
  {
    id: 'eel202',
    code: 'EEL202',
    name: 'Electrical Machines – II',
    type: 'DC',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'eee',
    semesterNumber: 4,
    topics: [
      { id: 'eel202-induction-motors', title: 'Three-Phase Induction Motors', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers equivalent circuit, torque-slip characteristics, and starting.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
      { id: 'eel202-synchronous-machines', title: 'Synchronous Generators & Motors', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers voltage regulation, V-curves, and synchronization.', questions: [], examTags: ['sessional-2', 'end-sem'], estimatedTime: 45 },
    ],
  },
  {
    id: 'eel204',
    code: 'EEL204',
    name: 'Power Systems – I',
    type: 'DC',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'eee',
    semesterNumber: 4,
    topics: [
      { id: 'eel204-transmission-line-parameters', title: 'Transmission Line Parameters & Modeling', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers GMD/GMR, short, medium, and long transmission line ABCD models.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
      { id: 'eel204-corona-insulators', title: 'Overhead Insulators, Corona & Cables', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers string efficiency, critical disruptive voltage, and underground cables.', questions: [], examTags: ['sessional-2', 'end-sem'], estimatedTime: 45 },
    ],
  },
  {
    id: 'eel206',
    code: 'EEL206',
    name: 'Control Systems',
    type: 'DC',
    ltp: [3, 1, 0],
    credits: 4,
    departmentId: 'eee',
    semesterNumber: 4,
    topics: [
      { id: 'eel206-transfer-functions-stability', title: 'Block Diagrams, SFG & Routh-Hurwitz Stability', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers Mason gain formula, steady-state errors, and stability criteria.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
      { id: 'eel206-root-locus-bode-nyquist', title: 'Root Locus, Bode & Nyquist Analysis', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers gain/phase margins and PID/lead-lag compensator design.', questions: [], examTags: ['sessional-2', 'end-sem'], estimatedTime: 45 },
    ],
  },
];
