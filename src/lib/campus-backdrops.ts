export type CampusBackdropType = 'photo' | 'video';

export interface CampusBackdrop {
  id: string;
  type: CampusBackdropType;
  name: string;
  location: string;
  presetLabel: string;
  imageUrl?: string;
  youtubeId?: string;
  cssFilter: string;
  tintOverlay: string;
  warmGlowPosition: string;
}

export const CAMPUS_BACKDROPS: CampusBackdrop[] = [
  {
    id: 'twilight-admin',
    type: 'photo',
    name: 'Twilight Campus',
    location: 'Main Avenue & Admin Block',
    presetLabel: 'Twilight Campus · Admin Block',
    imageUrl: '/assets/vnit-campus/admin-building.jpg',
    cssFilter: 'saturate(0.92) contrast(1.08) brightness(0.86)',
    tintOverlay:
      'linear-gradient(180deg, rgba(8, 13, 24, 0.55) 0%, rgba(7, 12, 20, 0.36) 45%, rgba(5, 9, 15, 0.78) 100%)',
    warmGlowPosition: '50% 44%',
  },
  {
    id: 'monsoon-mist',
    type: 'photo',
    name: 'Monsoon Mist',
    location: 'Main Roundabout & Greens',
    presetLabel: 'Monsoon Mist · Main Roundabout',
    imageUrl: '/assets/vnit-campus/vnit-campus-best.jpg',
    cssFilter: 'saturate(0.85) contrast(1.08) brightness(0.82)',
    tintOverlay:
      'linear-gradient(180deg, rgba(10, 20, 26, 0.58) 0%, rgba(11, 22, 28, 0.4) 50%, rgba(6, 12, 16, 0.82) 100%)',
    warmGlowPosition: '56% 52%',
  },
  {
    id: 'golden-courtyard',
    type: 'photo',
    name: 'Golden Courtyard',
    location: 'VNIT Main Building Lawn',
    presetLabel: 'Golden Courtyard · Main Lawn',
    imageUrl: '/assets/vnit-campus/vnit-main.jpg',
    cssFilter: 'saturate(0.88) contrast(1.06) brightness(0.8) sepia(0.14)',
    tintOverlay:
      'linear-gradient(180deg, rgba(16, 15, 20, 0.56) 0%, rgba(15, 16, 22, 0.38) 50%, rgba(7, 9, 13, 0.82) 100%)',
    warmGlowPosition: '46% 54%',
  },
  {
    id: 'academic-complex',
    type: 'photo',
    name: 'Academic Complex',
    location: 'New Academic Block',
    presetLabel: 'Slate Brick · Academic Complex',
    imageUrl: '/assets/vnit-campus/new-acad-building.jpg',
    cssFilter: 'saturate(0.86) contrast(1.08) brightness(0.8)',
    tintOverlay:
      'linear-gradient(180deg, rgba(10, 14, 22, 0.58) 0%, rgba(9, 14, 22, 0.42) 52%, rgba(6, 9, 14, 0.84) 100%)',
    warmGlowPosition: '52% 48%',
  },
  {
    id: 'hostel-towers',
    type: 'photo',
    name: 'Campus Towers',
    location: 'Hostel Complex & Lawns',
    presetLabel: 'Dusk Mist · Hostel Towers',
    imageUrl: '/assets/vnit-campus/boys-hostel.png',
    cssFilter: 'saturate(0.84) contrast(1.07) brightness(0.78)',
    tintOverlay:
      'linear-gradient(180deg, rgba(9, 15, 22, 0.56) 0%, rgba(10, 16, 24, 0.38) 48%, rgba(6, 10, 15, 0.82) 100%)',
    warmGlowPosition: '48% 45%',
  },
  {
    id: 'video-monsoon-4k',
    type: 'video',
    name: 'VNIT Monsoon 4K',
    location: 'Live Campus Walk (60fps)',
    presetLabel: 'Live Film: VNIT Monsoon 4K',
    youtubeId: 'BvQ50O4X6Ds',
    imageUrl: '/assets/vnit-campus/vnit-campus-best.jpg',
    cssFilter: 'saturate(0.86) contrast(1.08) brightness(0.84)',
    tintOverlay:
      'linear-gradient(180deg, rgba(8, 16, 22, 0.56) 0%, rgba(8, 16, 22, 0.36) 50%, rgba(5, 10, 14, 0.82) 100%)',
    warmGlowPosition: '50% 50%',
  },
  {
    id: 'video-campus-tour',
    type: 'video',
    name: 'VNIT Campus Tour',
    location: 'Main Building, CSE & Library',
    presetLabel: 'Live Film: VNIT Campus Tour',
    youtubeId: 'Ds5-EYTRloc',
    imageUrl: '/assets/vnit-campus/vnit-main.jpg',
    cssFilter: 'saturate(0.88) contrast(1.06) brightness(0.84)',
    tintOverlay:
      'linear-gradient(180deg, rgba(9, 14, 22, 0.56) 0%, rgba(9, 14, 22, 0.36) 50%, rgba(5, 9, 14, 0.82) 100%)',
    warmGlowPosition: '50% 50%',
  },
  {
    id: 'video-aerial-drone',
    type: 'video',
    name: 'VNIT Aerial Drone',
    location: 'Skyline & Green Canopy',
    presetLabel: 'Live Film: VNIT Aerial Drone',
    youtubeId: 'KAxG2Wv0N58',
    imageUrl: '/assets/vnit-campus/admin-building.jpg',
    cssFilter: 'saturate(0.9) contrast(1.06) brightness(0.84)',
    tintOverlay:
      'linear-gradient(180deg, rgba(8, 14, 22, 0.54) 0%, rgba(8, 14, 22, 0.36) 50%, rgba(5, 9, 14, 0.82) 100%)',
    warmGlowPosition: '50% 45%',
  },
  {
    id: 'video-hyperlapse',
    type: 'video',
    name: 'Cinematic Hyperlapse',
    location: 'VNIT Campus Loop',
    presetLabel: 'Live Film: VNIT Hyperlapse',
    youtubeId: 'e4pcBR2trW8',
    imageUrl: '/assets/vnit-campus/vnit-courtyard.jpg',
    cssFilter: 'saturate(0.88) contrast(1.08) brightness(0.84)',
    tintOverlay:
      'linear-gradient(180deg, rgba(9, 14, 22, 0.56) 0%, rgba(9, 14, 22, 0.38) 50%, rgba(5, 9, 14, 0.82) 100%)',
    warmGlowPosition: '50% 50%',
  },
  {
    id: 'video-drone-highlights',
    type: 'video',
    name: 'Drone Highlights',
    location: 'VNIT Campus Aerials',
    presetLabel: 'Live Film: Drone Highlights',
    youtubeId: '6sbUTfYRwKA',
    imageUrl: '/assets/vnit-campus/boys-hostel.png',
    cssFilter: 'saturate(0.88) contrast(1.07) brightness(0.84)',
    tintOverlay:
      'linear-gradient(180deg, rgba(9, 14, 22, 0.56) 0%, rgba(9, 14, 22, 0.38) 50%, rgba(5, 9, 14, 0.82) 100%)',
    warmGlowPosition: '50% 48%',
  },
];

export const DEFAULT_CAMPUS_BACKDROP = CAMPUS_BACKDROPS[0];

export function getCampusBackdrop(id?: string | null): CampusBackdrop {
  return CAMPUS_BACKDROPS.find((b) => b.id === id) ?? DEFAULT_CAMPUS_BACKDROP;
}
