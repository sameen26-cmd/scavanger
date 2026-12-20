export type Difficulty = 'easy' | 'classic' | 'tricky';

export type RhymeScheme = 'aabb' | 'abab' | 'limerick';

export type HuntTone = 'witty' | 'adventurous' | 'mysterious' | 'welcoming';

export type EngineSource = 'local' | 'ai';

export interface CampusLocationInput {
  id: string;
  name: string;
  detail: string;
}

export interface HuntOptions {
  title: string;
  startNote: string;
  difficulty: Difficulty;
  scheme: RhymeScheme;
  tone: HuntTone;
}

export interface GeneratedClue {
  id: string;
  stopNumber: number; // 1..5
  locationId: string;
  locationName: string;
  locationDetail: string;
  lines: string[];
  hint: string;
  rhymeScheme: RhymeScheme;
  archetypeLabel: string;
  checkInCode: string;
  variantIndex: number;
  isEdited?: boolean;
  source: EngineSource;
}

export interface SavedHunt {
  id: string;
  createdAt: string;
  updatedAt: string;
  options: HuntOptions;
  locations: CampusLocationInput[];
  clues: GeneratedClue[];
  source: EngineSource;
}

export interface EngineStatus {
  aiAvailable: boolean;
  provider: string | null;
}

export interface ValidationErrors {
  locations: Record<string, string>;
  general?: string;
}
