import type { CampusLocationInput, HuntOptions } from '../types/hunt';

export interface SampleTrail {
  id: string;
  label: string;
  description: string;
  options: Partial<HuntOptions>;
  locations: { name: string; detail: string }[];
}

export const SAMPLE_TRAILS: SampleTrail[] = [
  {
    id: 'classic-freshers',
    label: 'Classic Orientation',
    description: 'The iconic campus loop every fresher should know on day one.',
    options: {
      title: 'Freshers’ Welcome Trail',
      startNote: 'Meet at the flag pole outside the foyer to collect Envelope #1!',
      difficulty: 'classic',
      scheme: 'aabb',
      tone: 'witty',
    },
    locations: [
      { name: 'Central Library', detail: 'by the carved wooden return desk' },
      { name: 'Courtyard Fountain', detail: 'south stone bench facing the dome' },
      { name: 'Main Canteen', detail: 'beside the chai counter bulletin board' },
      { name: 'Clock Tower', detail: 'shaded archway near the brass plaque' },
      { name: 'Open-Air Amphitheatre', detail: 'top step under the old banyan tree' },
    ],
  },
  {
    id: 'campus-night',
    label: 'Twilight Mystery',
    description: 'Atmospheric ABAB clues suited for an evening torchlight hunt.',
    options: {
      title: 'Lanterns on the Quad',
      startNote: 'Bring a phone flashlight and stay together as a team of four.',
      difficulty: 'tricky',
      scheme: 'abab',
      tone: 'mysterious',
    },
    locations: [
      { name: 'Main Gate Arch', detail: 'left lantern pillar' },
      { name: 'Botanical Garden', detail: 'near the rose trellis gate' },
      { name: 'Physics Lab Wing', detail: 'glass showcase in the foyer' },
      { name: 'Main Auditorium', detail: 'lobby poster frame #3' },
      { name: 'Rooftop Terrace', detail: 'north rail overlooking the skyline' },
    ],
  },
  {
    id: 'playful-limerick',
    label: 'Playful Limerick Sprint',
    description: 'Fast, funny five-line clues that break the ice for new teams.',
    options: {
      title: 'Sprint & Snicker Hunt',
      startNote: 'Snap a team selfie at every check-in code before opening the next envelope.',
      difficulty: 'easy',
      scheme: 'limerick',
      tone: 'welcoming',
    },
    locations: [
      { name: 'Campus Bookstore', detail: 'rack near the greeting cards' },
      { name: 'Basketball Court', detail: 'behind the bleachers scoreboard' },
      { name: 'Art Studio', detail: 'beside the painted easel window' },
      { name: 'Hostel Common Room', detail: 'near the table tennis shelf' },
      { name: 'Central Quad', detail: 'steps facing the main flagpole' },
    ],
  },
];

export const QUICK_LOCATION_CHIPS: string[] = [
  'Central Library',
  'Main Canteen',
  'Clock Tower',
  'Botanical Garden',
  'Open-Air Amphitheatre',
  'Courtyard Fountain',
  'Main Auditorium',
  'Computer Lab',
  'Basketball Court',
  'Main Gate Arch',
  'Art Studio',
  'Campus Bookstore',
  'Admin Block',
  'Hostel Common Room',
  'Rooftop Terrace',
];

export function createEmptyLocations(): CampusLocationInput[] {
  return Array.from({ length: 5 }, (_, index) => ({
    id: `stop-${index + 1}`,
    name: '',
    detail: '',
  }));
}
