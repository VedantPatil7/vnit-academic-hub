import type { Subject } from '@/data/schema';

export const archSemester3: Subject[] = [
  {
    id: 'arl201',
    code: 'ARL201',
    name: 'Architectural Design – III',
    type: 'DC',
    ltp: [1, 0, 8],
    credits: 5,
    departmentId: 'architecture',
    semesterNumber: 3,
    topics: [
      { id: 'arl201-site-context-analysis', title: 'Site Context, Climate & Spatial Zoning', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers microclimate mapping, circulation diagrams, and residential/public typology.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 60 },
      { id: 'arl201-form-space-development', title: 'Form Development & Working Models', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers spatial hierarchy, daylighting, and jury presentation boards.', questions: [], examTags: ['end-sem'], estimatedTime: 60 },
    ],
  },
  {
    id: 'arl203',
    code: 'ARL203',
    name: 'Building Construction & Materials – III',
    type: 'DC',
    ltp: [2, 0, 3],
    credits: 4,
    departmentId: 'architecture',
    semesterNumber: 3,
    topics: [
      { id: 'arl203-rcc-slabs-stairs', title: 'RCC Foundations, Slabs & Staircase Detailing', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers isolated footings, one-way/two-way slabs, and dog-legged staircases.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
      { id: 'arl203-waterproofing-finishes', title: 'Damp-Proofing, Joinery & Interior Finishes', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers basement waterproofing, aluminum fenestration, and acoustic panels.', questions: [], examTags: ['sessional-2', 'end-sem'], estimatedTime: 45 },
    ],
  },
];

export const archSemester4: Subject[] = [
  {
    id: 'arl202',
    code: 'ARL202',
    name: 'Climatology & Passive Architecture',
    type: 'DC',
    ltp: [3, 0, 0],
    credits: 3,
    departmentId: 'architecture',
    semesterNumber: 4,
    topics: [
      { id: 'arl202-solar-geometry', title: 'Solar Geometry & Shading Device Design', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers sun-path diagrams, shadow angles, and Mahoney tables.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
      { id: 'arl202-passive-cooling', title: 'Thermal Comfort & Passive Cooling Strategies', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers bioclimatic charts, cross ventilation, and thermal mass.', questions: [], examTags: ['sessional-2', 'end-sem'], estimatedTime: 45 },
    ],
  },
  {
    id: 'arl204',
    code: 'ARL204',
    name: 'History of Architecture – II',
    type: 'DC',
    ltp: [3, 0, 0],
    credits: 3,
    departmentId: 'architecture',
    semesterNumber: 4,
    topics: [
      { id: 'arl204-indo-islamic-mughal', title: 'Indo-Islamic & Mughal Architecture', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers structural domes, squinches, charbagh layouts, and regional styles.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
      { id: 'arl204-modern-movement', title: 'Industrial Revolution to Modernism', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers Bauhaus, Le Corbusier, Frank Lloyd Wright, and Brutalism.', questions: [], examTags: ['sessional-2', 'end-sem'], estimatedTime: 45 },
    ],
  },
];

export const archSemester9: Subject[] = [
  {
    id: 'arl501',
    code: 'ARL501',
    name: 'Urban Design & Town Planning',
    type: 'DC',
    ltp: [3, 0, 2],
    credits: 4,
    departmentId: 'architecture',
    semesterNumber: 9,
    topics: [
      { id: 'arl501-urban-morphology', title: 'Urban Morphology, Public Realm & Walkability', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers Kevin Lynch elements, transit-oriented development, and master plans.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
      { id: 'arl501-smart-cities-zoning', title: 'Development Control Rules & Smart City Frameworks', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers FSI/FAR, UDPFI guidelines, and resilient urban infrastructure.', questions: [], examTags: ['sessional-2', 'end-sem'], estimatedTime: 45 },
    ],
  },
  {
    id: 'arp501',
    code: 'ARP501',
    name: 'Architectural Thesis – Pre-Design Seminar',
    type: 'DC',
    ltp: [1, 0, 8],
    credits: 5,
    departmentId: 'architecture',
    semesterNumber: 9,
    topics: [
      { id: 'arp501-thesis-synopsis', title: 'Thesis Topic Selection, Case Studies & Program', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers site feasibility, user profiling, area programming, and design brief.', questions: [], examTags: ['end-sem'], estimatedTime: 60 },
    ],
  },
];

export const archSemester10: Subject[] = [
  {
    id: 'arp502',
    code: 'ARP502',
    name: 'Architectural Thesis (Final Design)',
    type: 'DC',
    ltp: [0, 0, 24],
    credits: 12,
    departmentId: 'architecture',
    semesterNumber: 10,
    topics: [
      { id: 'arp502-design-development', title: 'Master Plan, Architectural Drawings & Services', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers structural integration, HVAC/MEP coordination, and sustainable detailing.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 90 },
      { id: 'arp502-external-jury', title: 'Physical Model, Walkthrough & External Jury', order: 2, videos: [], lectureNotes: 'Content coming soon. Covers final portfolio sheets, BIM visualization, and external jury defense.', questions: [], examTags: ['end-sem'], estimatedTime: 60 },
    ],
  },
  {
    id: 'arl502',
    code: 'ARL502',
    name: 'Professional Practice & Building Economics',
    type: 'DC',
    ltp: [3, 0, 0],
    credits: 3,
    departmentId: 'architecture',
    semesterNumber: 10,
    topics: [
      { id: 'arl502-coa-acts-tendering', title: 'COA Guidelines, Architects Act 1972 & Tendering', order: 1, videos: [], lectureNotes: 'Content coming soon. Covers scale of charges, arbitration, FIDIC contracts, and BOQ estimation.', questions: [], examTags: ['sessional-1', 'end-sem'], estimatedTime: 45 },
    ],
  },
];
